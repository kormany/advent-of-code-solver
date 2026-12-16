(() => {
    function paint(input, initialColor) {
        const computer = new Aoc2019Intcode(input);
        const panels = new Map(),
            painted = new Set();
        let x = 0,
            y = 0,
            direction = 0;
        const directions = [
            [0, -1],
            [1, 0],
            [0, 1],
            [-1, 0]
        ];
        panels.set('0,0', initialColor);
        while (!computer.halted) {
            const key = `${x},${y}`;
            computer.input.push(panels.get(key) ?? 0);
            const color = computer.run();
            if (color === undefined) break;
            const turn = computer.run();
            panels.set(key, color);
            painted.add(key);
            direction = (direction + (turn ? 1 : 3)) % 4;
            x += directions[direction][0];
            y += directions[direction][1];
        }
        return { panels, painted };
    }

    const part1 = input => paint(input, 0).painted.size;

    function part2(input) {
        const { panels } = paint(input, 1);
        const white = [...panels]
            .filter(([, color]) => color === 1)
            .map(([key]) => key.split(',').map(Number));
        const xs = white.map(p => p[0]),
            ys = white.map(p => p[1]);
        const rows = [];
        for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
            let row = '';
            for (let x = Math.min(...xs); x <= Math.max(...xs); x++)
                row += panels.get(`${x},${y}`) ? '#' : '.';
            rows.push(row);
        }
        return Aoc2019Decode(rows);
    }

    registerSolver(2019, 11, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 11, 2, function(input) {
        return part2(input);
    });
})();

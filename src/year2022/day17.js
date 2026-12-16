(() => {
    function tower(input, target) {
        const jets = input.trim(),
            shapes = [
                [
                    [0, 0],
                    [1, 0],
                    [2, 0],
                    [3, 0]
                ],
                [
                    [1, 0],
                    [0, 1],
                    [1, 1],
                    [2, 1],
                    [1, 2]
                ],
                [
                    [0, 0],
                    [1, 0],
                    [2, 0],
                    [2, 1],
                    [2, 2]
                ],
                [
                    [0, 0],
                    [0, 1],
                    [0, 2],
                    [0, 3]
                ],
                [
                    [0, 0],
                    [1, 0],
                    [0, 1],
                    [1, 1]
                ]
            ];
        const rows = [127],
            seen = new Map();
        let height = 0,
            jet = 0,
            extra = 0,
            skipped = false;

        function fits(shape, x, y) {
            return shape.every(
                ([dx, dy]) =>
                    x + dx >= 0 &&
                    x + dx < 7 &&
                    y + dy > 0 &&
                    !((rows[y + dy] || 0) & (1 << (x + dx)))
            );
        }

        for (let rock = 0; rock < target; rock++) {
            const shape = shapes[rock % 5];
            let x = 2,
                y = height + 4;
            while (true) {
                const dx = jets[jet] === '<' ? -1 : 1;
                jet = (jet + 1) % jets.length;
                if (fits(shape, x + dx, y)) x += dx;
                if (fits(shape, x, y - 1)) y--;
                else break;
            }
            for (const [dx, dy] of shape) {
                rows[y + dy] = (rows[y + dy] || 0) | (1 << (x + dx));
                height = Math.max(height, y + dy);
            }
            const key = `${rock % 5},${jet},${rows
                .slice(Math.max(0, height - 99), height + 1)
                .join(',')}`;
            if (!skipped && seen.has(key)) {
                const [previous, oldHeight] = seen.get(key),
                    period = rock - previous;
                const repeats = Math.floor((target - rock - 1) / period);
                rock += repeats * period;
                extra += repeats * (height - oldHeight);
                skipped = true;
            } else seen.set(key, [rock, height]);
        }
        return height + extra;
    }

    registerSolver(2022, 17, 1, function(input) {
        return tower(input, 2022);
    });

    registerSolver(2022, 17, 2, function(input) {
        return tower(input, 1000000000000);
    });
})();

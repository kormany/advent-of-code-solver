(() => {
    function* spiral() {
        let x = 0,
            y = 0,
            length = 1;
        yield [x, y];
        const directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1]
        ];
        for (let direction = 0; ; direction++) {
            const [dx, dy] = directions[direction % 4];
            for (let i = 0; i < length; i++) {
                x += dx;
                y += dy;
                yield [x, y];
            }
            if (direction % 2 === 1) length++;
        }
    }

    registerSolver(2017, 3, 1, function(input) {
        const target = Number(input.trim());
        let index = 0;
        for (const [x, y] of spiral())
            if (++index === target) return Math.abs(x) + Math.abs(y);
    });

    registerSolver(2017, 3, 2, function(input) {
        const target = Number(input.trim());
        const values = new Map([['0,0', 1]]);
        if (1 > target) return 1;
        for (const [x, y] of spiral()) {
            if (x === 0 && y === 0) continue;
            let sum = 0;
            for (let dy = -1; dy <= 1; dy++)
                for (let dx = -1; dx <= 1; dx++)
                    sum += values.get(`${x + dx},${y + dy}`) ?? 0;
            if (sum > target) return sum;
            values.set(`${x},${y}`, sum);
        }
    });
})();

(() => {
    function initial(input) {
        let mask = 0;
        [...input.trim().replace(/\s/g, '')].forEach((cell, i) => {
            if (cell === '#') mask |= 1 << i;
        });
        return mask;
    }

    const directions = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
    ];
    const alive = (mask, x, y) =>
        x >= 0 && x < 5 && y >= 0 && y < 5 ? (mask >> (y * 5 + x)) & 1 : 0;

    function part1(input) {
        let mask = initial(input);
        const seen = new Set();
        while (!seen.has(mask)) {
            seen.add(mask);
            let next = 0;
            for (let y = 0; y < 5; y++)
                for (let x = 0; x < 5; x++) {
                    const count = directions.reduce(
                        (sum, [dx, dy]) => sum + alive(mask, x + dx, y + dy),
                        0
                    );
                    if (count === 1 || (!alive(mask, x, y) && count === 2))
                        next |= 1 << (y * 5 + x);
                }
            mask = next;
        }
        return mask;
    }

    function recursive(input, minutes) {
        let levels = new Map([[0, initial(input) & ~(1 << 12)]]);
        for (let minute = 0; minute < minutes; minute++) {
            const next = new Map(),
                depths = [...levels.keys()];
            if (!depths.length) return 0;
            for (
                let depth = Math.min(...depths) - 1;
                depth <= Math.max(...depths) + 1;
                depth++
            ) {
                let mask = 0;
                const same = levels.get(depth) ?? 0,
                    outer = levels.get(depth - 1) ?? 0,
                    inner = levels.get(depth + 1) ?? 0;
                for (let y = 0; y < 5; y++)
                    for (let x = 0; x < 5; x++) {
                        if (x === 2 && y === 2) continue;
                        let count = 0;
                        for (const [dx, dy] of directions) {
                            const nx = x + dx,
                                ny = y + dy;
                            if (nx < 0 || nx > 4 || ny < 0 || ny > 4)
                                count += alive(outer, 2 + dx, 2 + dy);
                            else if (nx === 2 && ny === 2) {
                                for (let i = 0; i < 5; i++)
                                    count += dx
                                        ? alive(inner, dx === 1 ? 0 : 4, i)
                                        : alive(inner, i, dy === 1 ? 0 : 4);
                            } else count += alive(same, nx, ny);
                        }
                        if (count === 1 || (!alive(same, x, y) && count === 2))
                            mask |= 1 << (y * 5 + x);
                    }
                if (mask) next.set(depth, mask);
            }
            levels = next;
        }
        let count = 0;
        for (let mask of levels.values())
            while (mask) {
                mask &= mask - 1;
                count++;
            }
        return count;
    }

    const part2 = input => recursive(input, 200);

    registerSolver(2019, 24, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 24, 2, function(input) {
        return part2(input);
    });
})();

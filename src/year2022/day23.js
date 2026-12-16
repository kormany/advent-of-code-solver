(() => {
    function simulate(input, stopAtStable) {
        let elves = new Set();
        input
            .trim()
            .split(/\r?\n/)
            .forEach((row, y) =>
                [...row].forEach((c, x) => {
                    if (c === '#') elves.add(`${x},${y}`);
                })
            );
        const moves = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0]
        ];
        for (let round = 0; ; round++) {
            const proposals = new Map(),
                counts = new Map();
            for (const elf of elves) {
                const [x, y] = elf.split(',').map(Number);
                const occupied = (dx, dy) => elves.has(`${x + dx},${y + dy}`);
                if (
                    ![-1, 0, 1].some(dx =>
                        [-1, 0, 1].some(dy => (dx || dy) && occupied(dx, dy))
                    )
                )
                    continue;
                for (let i = 0; i < 4; i++) {
                    const [dx, dy] = moves[(round + i) % 4];
                    if (
                        [-1, 0, 1].some(offset =>
                            occupied(
                                dx + (dy ? offset : 0),
                                dy + (dx ? offset : 0)
                            )
                        )
                    )
                        continue;
                    const target = `${x + dx},${y + dy}`;
                    proposals.set(elf, target);
                    counts.set(target, (counts.get(target) || 0) + 1);
                    break;
                }
            }
            let moved = 0;
            for (const [from, to] of proposals)
                if (counts.get(to) === 1) {
                    elves.delete(from);
                    elves.add(to);
                    moved++;
                }
            if (stopAtStable && !moved) return round + 1;
            if (!stopAtStable && round === 9) {
                const positions = [...elves].map(e => e.split(',').map(Number));
                const xs = positions.map(p => p[0]),
                    ys = positions.map(p => p[1]);
                return (
                    (Math.max(...xs) - Math.min(...xs) + 1) *
                        (Math.max(...ys) - Math.min(...ys) + 1) -
                    elves.size
                );
            }
        }
    }

    registerSolver(2022, 23, 1, function(input) {
        return simulate(input, false);
    });

    registerSolver(2022, 23, 2, function(input) {
        return simulate(input, true);
    });
})();

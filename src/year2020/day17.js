(() => {
    function simulate(input, dimensions) {
        let active = new Set();
        input
            .trim()
            .split(/\r?\n/)
            .forEach((row, y) =>
                [...row].forEach((cell, x) => {
                    if (cell === '#')
                        active.add(
                            [x, y, ...Array(dimensions - 2).fill(0)].join(',')
                        );
                })
            );
        let offsets = [[]];
        for (let i = 0; i < dimensions; i++)
            offsets = offsets.flatMap(offset =>
                [-1, 0, 1].map(n => [...offset, n])
            );
        offsets = offsets.filter(offset => offset.some(Boolean));
        for (let cycle = 0; cycle < 6; cycle++) {
            const counts = new Map();
            for (const key of active) {
                const position = key.split(',').map(Number);
                for (const offset of offsets) {
                    const neighbor = position
                        .map((n, i) => n + offset[i])
                        .join(',');
                    counts.set(neighbor, (counts.get(neighbor) || 0) + 1);
                }
            }
            active = new Set(
                [...counts]
                    .filter(
                        ([key, count]) =>
                            count === 3 || (count === 2 && active.has(key))
                    )
                    .map(([key]) => key)
            );
        }
        return active.size;
    }

    registerSolver(2020, 17, 1, function(input) {
        return simulate(input, 3);
    });

    registerSolver(2020, 17, 2, function(input) {
        return simulate(input, 4);
    });
})();

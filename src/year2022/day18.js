(() => {
    const directions = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
    ];

    function surface(input, external) {
        const cubes = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.split(',').map(Number));
        const occupied = new Set(cubes.map(c => c.join(',')));
        if (!external)
            return cubes.reduce(
                (sum, c) =>
                    sum +
                    directions.filter(
                        d => !occupied.has(c.map((v, i) => v + d[i]).join(','))
                    ).length,
                0
            );
        const min = [0, 1, 2].map(i => Math.min(...cubes.map(c => c[i])) - 1);
        const max = [0, 1, 2].map(i => Math.max(...cubes.map(c => c[i])) + 1);
        const queue = [min],
            seen = new Set([min.join(',')]);
        let area = 0;
        for (let i = 0; i < queue.length; i++)
            for (const d of directions) {
                const next = queue[i].map((v, j) => v + d[j]),
                    key = next.join(',');
                if (occupied.has(key)) {
                    area++;
                    continue;
                }
                if (
                    seen.has(key) ||
                    next.some((v, j) => v < min[j] || v > max[j])
                )
                    continue;
                seen.add(key);
                queue.push(next);
            }
        return area;
    }

    registerSolver(2022, 18, 1, function(input) {
        return surface(input, false);
    });

    registerSolver(2022, 18, 2, function(input) {
        return surface(input, true);
    });
})();

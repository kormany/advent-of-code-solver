(() => {
    function solve(input, limit) {
        const points = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.match(/-?\d+/g).map(Number));
        const minX = Math.min(...points.map(p => p[0])),
            maxX = Math.max(...points.map(p => p[0]));
        const minY = Math.min(...points.map(p => p[1])),
            maxY = Math.max(...points.map(p => p[1]));
        const areas = points.map(() => 0),
            infinite = new Set();
        const margin = limit ? Math.ceil(limit / points.length) : 0;
        let region = 0;
        for (let y = minY - margin; y <= maxY + margin; y++) {
            for (let x = minX - margin; x <= maxX + margin; x++) {
                let best = Infinity,
                    owner = -1,
                    sum = 0;
                points.forEach(([px, py], i) => {
                    const distance = Math.abs(x - px) + Math.abs(y - py);
                    sum += distance;
                    if (distance < best) {
                        best = distance;
                        owner = i;
                    } else if (distance === best) owner = -1;
                });
                if (limit) {
                    if (sum < limit) region++;
                } else if (owner >= 0) {
                    areas[owner]++;
                    if (x === minX || x === maxX || y === minY || y === maxY)
                        infinite.add(owner);
                }
            }
        }
        return limit
            ? region
            : Math.max(0, ...areas.filter((_, i) => !infinite.has(i)));
    }

    registerSolver(2018, 6, 1, function(input) {
        return solve(input, 0);
    });

    registerSolver(2018, 6, 2, function(input) {
        return solve(input, 10000);
    });
})();

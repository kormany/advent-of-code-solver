(() => {
    function asteroids(input) {
        const points = [];
        input
            .trim()
            .split(/\r?\n/)
            .forEach((row, y) =>
                [...row].forEach((cell, x) => {
                    if (cell === '#') points.push([x, y]);
                })
            );
        return points;
    }

    function gcd(a, b) {
        return b ? gcd(b, a % b) : Math.abs(a);
    }

    function rays(points, station) {
        const groups = new Map();
        for (const point of points) {
            const dx = point[0] - station[0],
                dy = point[1] - station[1];
            if (!dx && !dy) continue;
            const divisor = gcd(dx, dy),
                key = `${dx / divisor},${dy / divisor}`;
            if (!groups.has(key)) groups.set(key, []);
            groups
                .get(key)
                .push({
                    point,
                    distance: dx * dx + dy * dy,
                    angle: (Math.atan2(dx, -dy) + 2 * Math.PI) % (2 * Math.PI)
                });
        }
        return groups;
    }

    function best(input) {
        const points = asteroids(input);
        let groups = new Map();
        for (const station of points) {
            const candidate = rays(points, station);
            if (candidate.size > groups.size) groups = candidate;
        }
        return groups;
    }

    const part1 = input => best(input).size;

    function part2(input) {
        const groups = [...best(input).values()];
        for (const group of groups)
            group.sort((a, b) => a.distance - b.distance);
        groups.sort((a, b) => a[0].angle - b[0].angle);
        let count = 0;
        while (groups.some(group => group.length)) {
            for (const group of groups)
                if (group.length) {
                    const { point } = group.shift();
                    if (++count === 200) return point[0] * 100 + point[1];
                }
        }
        throw new Error('Fewer than 200 asteroids.');
    }

    registerSolver(2019, 10, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 10, 2, function(input) {
        return part2(input);
    });
})();

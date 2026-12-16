(() => {
    function blueprints(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => line.match(/\d+/g).map(Number));
    }

    function geodes(blueprint, minutes) {
        const [, a, b, c, d, e, f] = blueprint;
        const costs = [
            [a, 0, 0],
            [b, 0, 0],
            [c, d, 0],
            [e, 0, f]
        ];
        const caps = [0, 1, 2].map(i => Math.max(...costs.map(c => c[i])));
        const memo = new Map();

        function search(time, resources, robots) {
            if (time <= 1) return robots[3] * time;
            resources = resources.map((v, i) =>
                Math.min(v, caps[i] * time - robots[i] * (time - 1))
            );
            const key = [time, ...resources, ...robots].join(',');
            if (memo.has(key)) return memo.get(key);
            let best = robots[3] * time;
            for (let type = 3; type >= 0; type--) {
                if (type < 3 && robots[type] >= caps[type]) continue;
                let wait = 0;
                for (let i = 0; i < 3; i++) {
                    const missing = costs[type][i] - resources[i];
                    if (missing > 0)
                        wait = Math.max(
                            wait,
                            robots[i]
                                ? Math.ceil(missing / robots[i])
                                : Infinity
                        );
                }
                const elapsed = wait + 1,
                    remaining = time - elapsed;
                if (remaining <= 0) continue;
                const nextRobots = robots.slice();
                nextRobots[type]++;
                if (
                    robots[3] * elapsed +
                        nextRobots[3] * remaining +
                        (remaining * (remaining - 1)) / 2 <=
                    best
                )
                    continue;
                const nextResources = resources.map(
                    (v, i) => v + robots[i] * elapsed - costs[type][i]
                );
                best = Math.max(
                    best,
                    robots[3] * elapsed +
                        search(remaining, nextResources, nextRobots)
                );
            }
            memo.set(key, best);
            return best;
        }

        return search(minutes, [0, 0, 0], [1, 0, 0, 0]);
    }

    registerSolver(2022, 19, 1, function(input) {
        return blueprints(input).reduce(
            (sum, b) => sum + b[0] * geodes(b, 24),
            0
        );
    });

    registerSolver(2022, 19, 2, function(input) {
        return blueprints(input)
            .slice(0, 3)
            .reduce((product, b) => product * geodes(b, 32), 1);
    });
})();

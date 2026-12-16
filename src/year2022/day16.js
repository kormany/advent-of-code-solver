(() => {
    function pressure(input, minutes, elephant) {
        const graph = new Map();
        for (const line of input.trim().split(/\r?\n/)) {
            const [, name, rate, neighbors] = line.match(
                new RegExp(
                    'Valve (\\w+) has flow rate=(\\d+); ' +
                    'tunnels? leads? to valves? (.+)'
                )
            );
            graph.set(name, {
                rate: Number(rate),
                neighbors: neighbors.split(', ')
            });
        }
        const useful = [...graph.keys()].filter(
            name => graph.get(name).rate > 0
        );
        const distances = new Map();
        for (const start of ['AA', ...useful]) {
            const queue = [start],
                dist = new Map([[start, 0]]);
            for (let i = 0; i < queue.length; i++)
                for (const next of graph.get(queue[i]).neighbors) {
                    if (!dist.has(next)) {
                        dist.set(next, dist.get(queue[i]) + 1);
                        queue.push(next);
                    }
                }
            distances.set(start, dist);
        }
        const best = new Float64Array(1 << useful.length),
            seen = new Map();

        function visit(position, time, mask, score) {
            const key = `${position},${time},${mask}`;
            if ((seen.get(key) ?? -1) >= score) return;
            seen.set(key, score);
            best[mask] = Math.max(best[mask], score);
            for (let i = 0; i < useful.length; i++) {
                if (mask & (1 << i)) continue;
                const next = useful[i],
                    remaining = time - distances.get(position).get(next) - 1;
                if (remaining > 0)
                    visit(
                        next,
                        remaining,
                        mask | (1 << i),
                        score + remaining * graph.get(next).rate
                    );
            }
        }

        visit('AA', minutes, 0, 0);
        if (!elephant) return best.reduce((a, b) => Math.max(a, b), 0);
        const subset = best.slice(),
            all = best.length - 1;
        for (let i = 0; i < useful.length; i++)
            for (let mask = 0; mask <= all; mask++)
                if (mask & (1 << i))
                    subset[mask] = Math.max(
                        subset[mask],
                        subset[mask ^ (1 << i)]
                    );
        return best.reduce(
            (max, score, mask) => Math.max(max, score + subset[all ^ mask]),
            0
        );
    }

    registerSolver(2022, 16, 1, function(input) {
        return pressure(input, 30, false);
    });

    registerSolver(2022, 16, 2, function(input) {
        return pressure(input, 26, true);
    });
})();

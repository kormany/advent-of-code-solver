(() => {
    function parse(input) {
        return [
            ...input.matchAll(/node-x(\d+)-y(\d+)\s+(\d+)T\s+(\d+)T\s+(\d+)T/g)
        ].map(match => {
            const [x, y, size, used, available] = match.slice(1).map(Number);
            return { x, y, size, used, available };
        });
    }

    registerSolver(2016, 22, 1, function(input) {
        const nodes = parse(input);
        let count = 0;
        for (const a of nodes)
            for (const b of nodes)
                if (a !== b && a.used > 0 && a.used <= b.available) count++;
        return count;
    });

    registerSolver(2016, 22, 2, function(input) {
        const nodes = parse(input),
            empty = nodes.findIndex(n => n.used === 0);
        const origin = nodes.findIndex(n => n.x === 0 && n.y === 0);
        const goal = nodes.reduce(
            (best, n, i) =>
                n.y === 0 && (best < 0 || n.x > nodes[best].x) ? i : best,
            -1
        );
        const open = nodes.map(n => n.used <= nodes[empty].size);
        const movable = nodes.filter((n, i) => open[i]);
        const minSize = Math.min(...movable.map(n => n.size));
        const maxSize = Math.max(...movable.map(n => n.size));
        const payloads = movable
            .filter(n => n.used > 0)
            .map(n => n.used)
            .sort((a, b) => a - b);
        const walls = nodes.filter((n, i) => !open[i]);
        if (
            payloads.at(-1) > minSize ||
            (payloads.length > 1 && payloads[0] + payloads[1] <= maxSize) ||
            walls.some(n => n.used <= maxSize || n.available >= payloads[0])
        )
            throw new Error('Grid does not fit the sliding-puzzle model.');
        const indices = new Map(nodes.map((n, i) => [`${n.x},${n.y}`, i]));
        const neighbors = nodes.map(n =>
            [
                [1, 0],
                [-1, 0],
                [0, 1],
                [0, -1]
            ]
                .map(([dx, dy]) => indices.get(`${n.x + dx},${n.y + dy}`))
                .filter(i => i !== undefined && open[i])
        );
        const queue = [[empty, goal, 0]],
            seen = new Set([empty * nodes.length + goal]);
        for (let head = 0; head < queue.length; head++) {
            const [space, target, steps] = queue[head];
            if (target === origin) return steps;
            for (const next of neighbors[space]) {
                const newTarget = next === target ? space : target;
                const key = next * nodes.length + newTarget;
                if (!seen.has(key)) {
                    seen.add(key);
                    queue.push([next, newTarget, steps + 1]);
                }
            }
        }
        throw new Error('No route found.');
    });
})();

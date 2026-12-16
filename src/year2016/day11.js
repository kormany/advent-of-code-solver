(() => {
    function solve(input, extra) {
        const elements = new Map();
        input
            .trim()
            .split(/\r?\n/)
            .forEach((line, floor) => {
                for (const match of line.matchAll(
                    /([a-z]+)(?:-compatible)? (microchip|generator)/g
                )) {
                    const [, name, type] = match;
                    if (!elements.has(name)) elements.set(name, [-1, -1]);
                    elements.get(name)[type === 'generator' ? 0 : 1] = floor;
                }
            });
        const pairs = [...elements.values()];
        if (extra) pairs.push([0, 0], [0, 0]);

        function safe(pairs) {
            const generators = new Set(pairs.map(pair => pair[0]));
            return pairs.every(([g, m]) => g === m || !generators.has(m));
        }

        function key(floor, pairs) {
            return (
                floor +
                ':' +
                pairs
                    .map(p => p.join(''))
                    .sort()
                    .join(',')
            );
        }

        const queue = [[0, pairs, 0]],
            seen = new Set([key(0, pairs)]);
        for (let head = 0; head < queue.length; head++) {
            const [floor, pairs, steps] = queue[head];
            if (pairs.every(([g, m]) => g === 3 && m === 3)) return steps;
            const items = [];
            pairs.forEach((pair, i) =>
                pair.forEach((f, j) => {
                    if (f === floor) items.push([i, j]);
                })
            );
            const loads = items.map(item => [item]);
            for (let i = 0; i < items.length; i++)
                for (let j = i + 1; j < items.length; j++)
                    loads.push([items[i], items[j]]);
            for (const nextFloor of [floor + 1, floor - 1]) {
                if (nextFloor < 0 || nextFloor > 3) continue;
                if (
                    nextFloor < floor &&
                    !pairs.some(pair => pair.some(f => f < floor))
                )
                    continue;
                for (const load of loads) {
                    const next = pairs.map(pair => pair.slice());
                    for (const [i, j] of load) next[i][j] = nextFloor;
                    if (!safe(next)) continue;
                    const id = key(nextFloor, next);
                    if (!seen.has(id)) {
                        seen.add(id);
                        queue.push([nextFloor, next, steps + 1]);
                    }
                }
            }
        }
        throw new Error('No safe route found.');
    }

    registerSolver(2016, 11, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2016, 11, 2, function(input) {
        return solve(input, true);
    });
})();

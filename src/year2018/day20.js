(() => {
    function distances(input) {
        const graph = new Map(),
            stack = [];
        let positions = new Set(['0,0']);
        const directions = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] };

        function connect(a, b) {
            if (!graph.has(a)) graph.set(a, new Set());
            if (!graph.has(b)) graph.set(b, new Set());
            graph.get(a).add(b);
            graph.get(b).add(a);
        }

        for (const char of input.trim()) {
            if (char === '(')
                stack.push({ start: new Set(positions), end: new Set() });
            else if (char === '|') {
                const frame = stack.at(-1);
                for (const p of positions) frame.end.add(p);
                positions = new Set(frame.start);
            } else if (char === ')') {
                const frame = stack.pop();
                for (const p of positions) frame.end.add(p);
                positions = frame.end;
            } else if (directions[char]) {
                const [dx, dy] = directions[char],
                    next = new Set();
                for (const p of positions) {
                    const [x, y] = p.split(',').map(Number),
                        q = `${x + dx},${y + dy}`;
                    connect(p, q);
                    next.add(q);
                }
                positions = next;
            }
        }
        const queue = ['0,0'],
            distance = new Map([['0,0', 0]]);
        for (let i = 0; i < queue.length; i++)
            for (const next of graph.get(queue[i]) || []) {
                if (distance.has(next)) continue;
                distance.set(next, distance.get(queue[i]) + 1);
                queue.push(next);
            }
        return [...distance.values()];
    }

    registerSolver(2018, 20, 1, function(input) {
        return distances(input).reduce((a, b) => Math.max(a, b), 0);
    });

    registerSolver(2018, 20, 2, function(input) {
        return distances(input).filter(d => d >= 1000).length;
    });
})();

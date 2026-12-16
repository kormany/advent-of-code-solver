(() => {
    function solve(input, start, requireBoth) {
        const graph = new Map(
            input
                .trim()
                .split(/\r?\n/)
                .map(line => {
                    const [node, destinations] = line.split(':');
                    return [
                        node,
                        destinations.trim().split(/\s+/).filter(Boolean)
                    ];
                })
        );
        const memo = new Map();
        const active = new Set();

        function count(node, flags) {
            if (node === 'dac') flags |= 1;
            if (node === 'fft') flags |= 2;
            if (node === 'out') return !requireBoth || flags === 3 ? 1n : 0n;
            const key = `${node}:${flags}`;
            if (memo.has(key)) return memo.get(key);
            if (active.has(key))
                throw new Error('Unexpected cycle in reactor graph.');
            active.add(key);
            let total = 0n;
            for (const next of graph.get(node) ?? [])
                total += count(next, flags);
            active.delete(key);
            memo.set(key, total);
            return total;
        }

        return count(start, 0);
    }

    registerSolver(2025, 11, 1, function(input) {
        return solve(input, 'you', false);
    });

    registerSolver(2025, 11, 2, function(input) {
        return solve(input, 'svr', true);
    });
})();

(() => {
    function solve(input, part) {
        const graph = new Map();
        for (const line of input.trim().split(/\r?\n/)) {
            const [a, b] = line.split('-');
            if (!graph.has(a)) graph.set(a, new Set());
            if (!graph.has(b)) graph.set(b, new Set());
            graph.get(a).add(b);
            graph.get(b).add(a);
        }
        const nodes = [...graph.keys()].sort();
        if (part === 1) {
            let count = 0;
            for (const a of nodes)
                for (const b of graph.get(a))
                    if (b > a)
                        for (const c of graph.get(b))
                            if (
                                c > b &&
                                graph.get(a).has(c) &&
                                [a, b, c].some(n => n.startsWith('t'))
                            )
                                count++;
            return count;
        }
        let best = [];

        function search(clique, candidates, excluded) {
            if (clique.length + candidates.size <= best.length) return;
            if (!candidates.size && !excluded.size) {
                best = clique.slice();
                return;
            }
            const pivot = [...candidates, ...excluded].reduce(
                (best, node) =>
                    best === null ||
                    [...candidates].filter(c => graph.get(node).has(c)).length >
                        [...candidates].filter(c => graph.get(best).has(c))
                            .length
                        ? node
                        : best,
                null
            );
            for (const node of [...candidates]) {
                if (pivot !== null && graph.get(pivot).has(node)) continue;
                const neighbors = graph.get(node);
                search(
                    [...clique, node],
                    new Set([...candidates].filter(c => neighbors.has(c))),
                    new Set([...excluded].filter(c => neighbors.has(c)))
                );
                candidates.delete(node);
                excluded.add(node);
            }
        }

        search([], new Set(nodes), new Set());
        return best.sort().join(',');
    }

    registerSolver(2024, 23, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 23, 2, function(input) {
        return solve(input, 2);
    });
})();

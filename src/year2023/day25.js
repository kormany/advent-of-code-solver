(() => {
    function minCut(input) {
        const edges = new Set(),
            names = new Set();
        for (const line of input.trim().split(/\r?\n/)) {
            const [name, neighbors] = line.split(':');
            names.add(name);
            for (const neighbor of neighbors.trim().split(/\s+/)) {
                names.add(neighbor);
                edges.add([name, neighbor].sort().join(' '));
            }
        }
        const labels = [...names],
            ids = new Map(labels.map((name, i) => [name, i]));
        const graph = labels.map(() => new Map()),
            sizes = labels.map(() => 1);
        for (const edge of edges) {
            const [a, b] = edge.split(' ').map(name => ids.get(name));
            graph[a].set(b, 1);
            graph[b].set(a, 1);
        }
        const active = new Set(labels.map((_, i) => i));
        let best = Infinity,
            product = 0;
        while (active.size > 1) {
            const used = new Set(),
                weights = new Float64Array(labels.length);
            let previous = -1;
            for (let i = 0; i < active.size; i++) {
                let selected = -1;
                for (const node of active)
                    if (
                        !used.has(node) &&
                        (selected < 0 || weights[node] > weights[selected])
                    )
                        selected = node;
                if (i === active.size - 1) {
                    if (weights[selected] < best) {
                        best = weights[selected];
                        product =
                            sizes[selected] * (labels.length - sizes[selected]);
                    }
                    if (best === 3) return product;
                    for (const [neighbor, weight] of graph[selected]) {
                        graph[neighbor].delete(selected);
                        if (neighbor === previous) continue;
                        const combined =
                            (graph[previous].get(neighbor) || 0) + weight;
                        graph[previous].set(neighbor, combined);
                        graph[neighbor].set(previous, combined);
                    }
                    graph[previous].delete(selected);
                    sizes[previous] += sizes[selected];
                    active.delete(selected);
                } else {
                    used.add(selected);
                    for (const [neighbor, weight] of graph[selected])
                        if (!used.has(neighbor)) weights[neighbor] += weight;
                    previous = selected;
                }
            }
        }
        return product;
    }

    registerSolver(2023, 25, 1, function(input) {
        return minCut(input);
    });
})();

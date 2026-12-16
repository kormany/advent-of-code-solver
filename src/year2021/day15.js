(() => {
    function solve(input, part) {
        const grid = input
            .trim()
            .split(/\s+/)
            .map(s => [...s].map(Number));
        const h = grid.length,
            w = grid[0].length,
            H = h * (part === 1 ? 1 : 5),
            W = w * (part === 1 ? 1 : 5);
        const dist = new Float64Array(H * W).fill(Infinity);
        dist[0] = 0;
        const buckets = [[0]];
        for (let cost = 0; cost < buckets.length; cost++) {
            for (const id of buckets[cost] || []) {
                if (dist[id] !== cost) continue;
                if (id === H * W - 1) return cost;
                const r = Math.floor(id / W),
                    c = id % W;
                for (const [y, x] of [
                    [r - 1, c],
                    [r + 1, c],
                    [r, c - 1],
                    [r, c + 1]
                ]) {
                    if (y < 0 || x < 0 || y >= H || x >= W) continue;
                    const risk =
                        ((grid[y % h][x % w] +
                            Math.floor(y / h) +
                            Math.floor(x / w) -
                            1) %
                            9) +
                        1;
                    const next = y * W + x,
                        newCost = cost + risk;
                    if (newCost < dist[next]) {
                        dist[next] = newCost;
                        (buckets[newCost] ??= []).push(next);
                    }
                }
            }
        }
    }

    registerSolver(2021, 15, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 15, 2, function(input) {
        return solve(input, 2);
    });
})();

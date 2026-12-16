(() => {
    function solve(input, part) {
        const grid = input.trim().split(/\r?\n/),
            width = grid[0].length;
        const startY = grid.findIndex(row => row.includes('S')),
            endY = grid.findIndex(row => row.includes('E'));
        const start = (startY * width + grid[startY].indexOf('S')) * 4;
        const end = (endY * width + grid[endY].indexOf('E')) * 4;
        const directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1]
        ];

        function distances(sources, reverse) {
            const dist = new Float64Array(grid.length * width * 4).fill(
                    Infinity
                ),
                heap = [];

            function push(item) {
                let i = heap.length;
                heap.push(item);
                while (i > 0) {
                    const p = (i - 1) >> 1;
                    if (heap[p][0] <= item[0]) break;
                    heap[i] = heap[p];
                    i = p;
                }
                heap[i] = item;
            }

            function pop() {
                const first = heap[0],
                    last = heap.pop();
                if (heap.length) {
                    let i = 0;
                    while (i * 2 + 1 < heap.length) {
                        let j = i * 2 + 1;
                        if (j + 1 < heap.length && heap[j + 1][0] < heap[j][0])
                            j++;
                        if (heap[j][0] >= last[0]) break;
                        heap[i] = heap[j];
                        i = j;
                    }
                    heap[i] = last;
                }
                return first;
            }

            for (const source of sources) {
                dist[source] = 0;
                push([0, source]);
            }
            while (heap.length) {
                const [cost, state] = pop();
                if (cost !== dist[state]) continue;
                const d = state % 4,
                    cell = state >> 2,
                    x = cell % width,
                    y = Math.floor(cell / width),
                    [dx, dy] = directions[d];
                const nx = x + (reverse ? -dx : dx),
                    ny = y + (reverse ? -dy : dy);
                const edges = [
                    [cell * 4 + ((d + 1) % 4), 1000],
                    [cell * 4 + ((d + 3) % 4), 1000]
                ];
                if (grid[ny]?.[nx] && grid[ny][nx] !== '#')
                    edges.push([(ny * width + nx) * 4 + d, 1]);
                for (const [next, weight] of edges)
                    if (cost + weight < dist[next]) {
                        dist[next] = cost + weight;
                        push([dist[next], next]);
                    }
            }
            return dist;
        }

        const ends = [end, end + 1, end + 2, end + 3],
            from = distances([start], false),
            best = Math.min(...ends.map(e => from[e]));
        if (part === 1) return best;
        const to = distances(ends, true),
            cells = new Set();
        for (let i = 0; i < from.length; i++)
            if (Number.isFinite(best) && from[i] + to[i] === best)
                cells.add(i >> 2);
        return cells.size;
    }

    registerSolver(2024, 16, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 16, 2, function(input) {
        return solve(input, 2);
    });
})();

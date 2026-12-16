(() => {
    function solve(input, minimum, maximum) {
        const grid = input
            .trim()
            .split(/\r?\n/)
            .map(row => [...row].map(Number));
        const height = grid.length,
            width = grid[0].length;
        const directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1]
        ];
        const distances = new Map(),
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
                    let c = i * 2 + 1;
                    if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
                    if (heap[c][0] >= last[0]) break;
                    heap[i] = heap[c];
                    i = c;
                }
                heap[i] = last;
            }
            return first;
        }

        push([0, 0, 0, -1]);
        while (heap.length) {
            const [cost, x, y, d] = pop(),
                key = `${x},${y},${d}`;
            if (distances.has(key) && distances.get(key) < cost) continue;
            if (x === width - 1 && y === height - 1) return cost;
            for (let n = 0; n < 4; n++) {
                if (d >= 0 && n % 2 === d % 2) continue;
                let nx = x,
                    ny = y,
                    nextCost = cost;
                for (let length = 1; length <= maximum; length++) {
                    nx += directions[n][0];
                    ny += directions[n][1];
                    if (grid[ny]?.[nx] === undefined) break;
                    nextCost += grid[ny][nx];
                    if (length < minimum) continue;
                    const k = `${nx},${ny},${n}`;
                    if (nextCost < (distances.get(k) ?? Infinity)) {
                        distances.set(k, nextCost);
                        push([nextCost, nx, ny, n]);
                    }
                }
            }
        }
        throw new Error('No route found.');
    }

    registerSolver(2023, 17, 1, function(input) {
        return solve(input, 1, 3);
    });

    registerSolver(2023, 17, 2, function(input) {
        return solve(input, 4, 10);
    });
})();

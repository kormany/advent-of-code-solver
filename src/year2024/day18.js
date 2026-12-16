(() => {
    function solve(input, part) {
        const bytes = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.split(',').map(Number));
        const size = 71;

        function distance(count) {
            const blocked = new Set(
                bytes.slice(0, count).map(([x, y]) => y * size + x)
            );
            const end = size * size - 1;
            if (blocked.has(0) || blocked.has(end)) return -1;
            const queue = [0],
                dist = new Int32Array(size * size).fill(-1);
            dist[0] = 0;
            for (const cell of queue) {
                if (cell === end) return dist[cell];
                const x = cell % size,
                    y = Math.floor(cell / size);
                for (const [dx, dy] of [
                    [1, 0],
                    [-1, 0],
                    [0, 1],
                    [0, -1]
                ]) {
                    const nx = x + dx,
                        ny = y + dy,
                        next = ny * size + nx;
                    if (
                        nx < 0 ||
                        nx >= size ||
                        ny < 0 ||
                        ny >= size ||
                        blocked.has(next) ||
                        dist[next] >= 0
                    )
                        continue;
                    dist[next] = dist[cell] + 1;
                    queue.push(next);
                }
            }
            return -1;
        }

        if (part === 1) return distance(1024);
        let low = 0,
            high = bytes.length;
        if (distance(high) >= 0) throw new Error('Path never blocked.');
        while (high - low > 1) {
            const mid = (low + high) >> 1;
            if (distance(mid) < 0) high = mid;
            else low = mid;
        }
        return bytes[high - 1].join(',');
    }

    registerSolver(2024, 18, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 18, 2, function(input) {
        return solve(input, 2);
    });
})();

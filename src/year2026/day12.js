(() => {
    const directions = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1]
    ];

    function ports(size) {
        const center = Math.floor(size / 2);

        return [
            center,
            (size - 1) * size + center,
            center * size,
            center * size + size - 1
        ];
    }

    function mundaneDistances(grid) {
        const size = grid.length;
        const cells = grid.join('');
        const entrances = ports(size);

        return entrances.map(start => {
            const distance = new Int32Array(cells.length).fill(-1);
            const queue = [start];
            distance[start] = 0;

            for (let i = 0; i < queue.length; i++) {
                const id = queue[i];
                const x = Math.floor(id / size);
                const y = id % size;

                for (const [dx, dy] of directions) {
                    const nx = x + dx;
                    const ny = y + dy;
                    const next = nx * size + ny;

                    if (
                        nx < 0 ||
                        nx >= size ||
                        ny < 0 ||
                        ny >= size ||
                        cells[next] === '#' ||
                        distance[next] !== -1
                    )
                        continue;

                    distance[next] = distance[id] + 1;
                    queue.push(next);
                }
            }

            return entrances.map(id =>
                distance[id] === -1 ? null : BigInt(distance[id])
            );
        });
    }

    function shortestPaths(edges, start) {
        const distances = new Array(edges.length).fill(null);
        const visited = new Uint8Array(edges.length);
        distances[start] = 0n;

        for (;;) {
            let current = -1;

            for (let i = 0; i < distances.length; i++) {
                if (visited[i] || distances[i] === null) continue;
                if (current === -1 || distances[i] < distances[current])
                    current = i;
            }

            if (current === -1) break;
            visited[current] = 1;

            for (const [next, cost] of edges[current]) {
                const distance = distances[current] + cost;

                if (distances[next] === null || distance < distances[next])
                    distances[next] = distance;
            }
        }

        return distances;
    }

    function recursiveDistances(grid, previous) {
        const size = grid.length;
        const cells = grid.join('');
        const edges = Array.from({ length: cells.length * 4 }, () => []);

        for (let id = 0; id < cells.length; id++) {
            const x = Math.floor(id / size);
            const y = id % size;
            const distances = previous.get(cells[id]);

            for (let from = 0; from < 4; from++) {
                const source = id * 4 + from;

                for (let to = 0; to < 4; to++) {
                    if (from === to || distances[from][to] === null) continue;
                    edges[source].push([id * 4 + to, distances[from][to]]);
                }

                const [dx, dy] = directions[from];
                const nx = x + dx;
                const ny = y + dy;

                if (nx >= 0 && nx < size && ny >= 0 && ny < size) {
                    const next = nx * size + ny;
                    edges[source].push([next * 4 + (from ^ 1), 1n]);
                }
            }
        }

        const entrances = ports(size).map((id, side) => id * 4 + side);

        return entrances.map(start => {
            const distances = shortestPaths(edges, start);
            return entrances.map(id => distances[id]);
        });
    }

    registerSolver(2026, 12, 1, function(input) {
        const rooms = new Map();
        let distances = new Map();

        for (const block of input.trim().split(/\r?\n\r?\n\r?\n/)) {
            const [header, recursive, mundane] = block.split(/\r?\n\r?\n/);
            const name = header.match(/Room "(.+)"/)[1];

            rooms.set(name, recursive.split(/\r?\n/));
            distances.set(name, mundaneDistances(mundane.split(/\r?\n/)));
        }

        for (let depth = 0; depth < 9; depth++) {
            const next = new Map();

            for (const [name, grid] of rooms)
                next.set(name, recursiveDistances(grid, distances));

            distances = next;
        }

        const answer = distances.get('T')[2][3];

        if (answer === null) throw new Error('No path through the workshop.');

        return answer;
    });
})();

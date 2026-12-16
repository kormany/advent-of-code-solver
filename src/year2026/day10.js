(() => {
    const directions = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1]
    ];

    function parseRegion(input) {
        const grid = input.split(/\r?\n/);
        const width = grid[0].length;
        const cells = grid.join('');
        const robots = [];
        const shelters = [];
        const moves = Array.from({ length: cells.length }, () => []);

        for (let id = 0; id < cells.length; id++) {
            if (cells[id] === '#') continue;
            if (cells[id] === '@') robots.push(id);
            if (cells[id] === 'S') shelters.push(id);

            const x = Math.floor(id / width);
            const y = id % width;

            for (const [dx, dy] of directions) {
                const nx = x + dx;
                const ny = y + dy;
                const next = nx * width + ny;

                if (
                    nx < 0 ||
                    nx >= grid.length ||
                    ny < 0 ||
                    ny >= width ||
                    cells[next] === '#'
                )
                    moves[id].push(id);
                else moves[id].push(next);
            }
        }

        return { robots, shelters, moves };
    }

    function getDistances(moves, starts) {
        const distances = new Int32Array(moves.length).fill(-1);
        const queue = [...starts];

        for (const start of queue) distances[start] = 0;

        for (let i = 0; i < queue.length; i++) {
            const current = queue[i];

            for (const next of moves[current]) {
                if (distances[next] !== -1) continue;

                distances[next] = distances[current] + 1;
                queue.push(next);
            }
        }

        return distances;
    }

    function individualMoves(region) {
        const { robots, shelters, moves } = region;
        const distances = shelters.map(shelter =>
            getDistances(moves, [shelter])
        );

        let costs = new Map([[0n, 0]]);

        for (const robot of robots) {
            const nextCosts = new Map();

            for (const [used, cost] of costs) {
                for (let i = 0; i < shelters.length; i++) {
                    const bit = 1n << BigInt(i);
                    const distance = distances[i][robot];

                    if (used & bit || distance === -1) continue;

                    const next = used | bit;
                    const total = cost + distance;

                    if (total < (nextCosts.get(next) ?? Infinity))
                        nextCosts.set(next, total);
                }
            }

            costs = nextCosts;
        }

        if (costs.size === 0) throw new Error('No matching shelters found.');

        let minimum = Infinity;
        for (const cost of costs.values()) minimum = Math.min(minimum, cost);
        return minimum;
    }

    function broadcast(positions, direction, moves, independent) {
        if (independent)
            return positions.map(position => moves[position][direction]);

        const next = positions.slice();
        const occupied = new Set(positions);
        const ordered = positions.map((_, i) => i);

        ordered.sort((a, b) =>
            direction === 0 || direction === 2
                ? positions[a] - positions[b]
                : positions[b] - positions[a]
        );

        for (const i of ordered) {
            const from = positions[i];
            const to = moves[from][direction];

            if (from === to || occupied.has(to)) continue;

            occupied.delete(from);
            occupied.add(to);
            next[i] = to;
        }

        return next.sort((a, b) => a - b);
    }

    function sharedMoves(region) {
        const { robots, shelters, moves } = region;
        const distances = getDistances(moves, shelters);
        const independent = robots.every((robot, i) => {
            const reachable = getDistances(moves, [robot]);
            return robots.every(
                (other, j) => i === j || reachable[other] === -1
            );
        });

        function heuristic(positions) {
            let maximum = 0;

            for (const position of positions) {
                if (distances[position] === -1) return Infinity;
                maximum = Math.max(maximum, distances[position]);
            }

            return maximum;
        }

        const initial = robots.join(',');
        const best = new Map([[initial, 0]]);
        const queues = [];

        function enqueue(positions, steps) {
            const priority = steps + heuristic(positions);

            if (!Number.isFinite(priority)) return;
            if (!queues[priority]) queues[priority] = [];

            queues[priority].push({ positions, steps });
        }

        enqueue(robots, 0);

        for (let priority = 0; priority < queues.length; priority++) {
            const queue = queues[priority];
            if (!queue) continue;

            while (queue.length) {
                const { positions, steps } = queue.pop();
                const key = positions.join(',');

                if (best.get(key) !== steps) continue;
                if (heuristic(positions) === 0) return steps;

                for (let d = 0; d < directions.length; d++) {
                    const next = broadcast(positions, d, moves, independent);
                    const nextKey = next.join(',');
                    const nextSteps = steps + 1;

                    if (nextSteps >= (best.get(nextKey) ?? Infinity)) continue;

                    best.set(nextKey, nextSteps);
                    enqueue(next, nextSteps);
                }
            }
        }

        throw new Error('Robots cannot reach the shelters.');
    }

    function solve(input, broadcastMode) {
        let product = 1n;

        for (const block of input.trim().split(/\r?\n\s*\r?\n/)) {
            const region = parseRegion(block);
            const steps = broadcastMode
                ? sharedMoves(region)
                : individualMoves(region);
            product *= BigInt(steps);
        }

        return product;
    }

    registerSolver(2026, 10, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2026, 10, 2, function(input) {
        return solve(input, true);
    });
})();

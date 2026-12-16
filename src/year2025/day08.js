(() => {
    function solve(input, connectAll, limit = 1000) {
        const points = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.split(',').map(Number));
        const edges = [];
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const distance = points[i].reduce(
                    (sum, value, k) => sum + (value - points[j][k]) ** 2,
                    0
                );
                edges.push({ i, j, distance });
            }
        }
        edges.sort((a, b) => a.distance - b.distance);
        const parent = points.map((_, i) => i);
        const size = points.map(() => 1);

        function find(i) {
            while (parent[i] !== i) {
                parent[i] = parent[parent[i]];
                i = parent[i];
            }
            return i;
        }

        let components = points.length;
        for (const { i, j } of connectAll ? edges : edges.slice(0, limit)) {
            const a = find(i),
                b = find(j);
            if (a === b) continue;
            parent[b] = a;
            size[a] += size[b];
            components--;
            if (connectAll && components === 1)
                return BigInt(points[i][0]) * BigInt(points[j][0]);
        }
        return size
            .filter((_, i) => parent[i] === i)
            .sort((a, b) => b - a)
            .slice(0, 3)
            .reduce((a, b) => a * b, 1);
    }

    registerSolver(2025, 8, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2025, 8, 2, function(input) {
        return solve(input, true);
    });
})();

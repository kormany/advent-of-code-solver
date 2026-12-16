registerSolver(2018, 25, 1, function(input) {
    const points = input
        .trim()
        .split(/\r?\n/)
        .map(line => line.split(',').map(Number));
    const parent = points.map((_, i) => i);

    function root(i) {
        while (parent[i] !== i) {
            parent[i] = parent[parent[i]];
            i = parent[i];
        }
        return i;
    }

    for (let i = 0; i < points.length; i++)
        for (let j = 0; j < i; j++) {
            const distance = points[i].reduce(
                (sum, x, k) => sum + Math.abs(x - points[j][k]),
                0
            );
            if (distance <= 3) parent[root(i)] = root(j);
        }
    return new Set(points.map((_, i) => root(i))).size;
});

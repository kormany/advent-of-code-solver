(() => {
    function settle(input) {
        const bricks = input
            .trim()
            .split(/\r?\n/)
            .map(line => {
                const [a, b] = line
                    .split('~')
                    .map(s => s.split(',').map(Number));
                return {
                    min: a.map((v, i) => Math.min(v, b[i])),
                    max: a.map((v, i) => Math.max(v, b[i]))
                };
            })
            .sort((a, b) => a.min[2] - b.min[2]);
        const surface = new Map(),
            supports = [],
            above = bricks.map(() => []);
        for (let i = 0; i < bricks.length; i++) {
            const { min, max } = bricks[i];
            let height = 0,
                parents = new Set();
            for (let x = min[0]; x <= max[0]; x++)
                for (let y = min[1]; y <= max[1]; y++) {
                    const cell = surface.get(`${x},${y}`);
                    if (!cell) continue;
                    if (cell.height > height) {
                        height = cell.height;
                        parents = new Set();
                    }
                    if (cell.height === height) parents.add(cell.id);
                }
            supports.push([...parents]);
            for (const parent of parents) above[parent].push(i);
            for (let x = min[0]; x <= max[0]; x++)
                for (let y = min[1]; y <= max[1]; y++)
                    surface.set(`${x},${y}`, {
                        height: height + max[2] - min[2] + 1,
                        id: i
                    });
        }
        return { supports, above };
    }

    registerSolver(2023, 22, 1, function(input) {
        const { supports, above } = settle(input);
        return above.filter(children =>
            children.every(id => supports[id].length > 1)
        ).length;
    });

    registerSolver(2023, 22, 2, function(input) {
        const { supports, above } = settle(input);
        let total = 0;
        for (let i = 0; i < above.length; i++) {
            const fallen = new Set([i]),
                queue = [i];
            for (let j = 0; j < queue.length; j++)
                for (const child of above[queue[j]]) {
                    if (
                        !fallen.has(child) &&
                        supports[child].every(p => fallen.has(p))
                    ) {
                        fallen.add(child);
                        queue.push(child);
                    }
                }
            total += fallen.size - 1;
        }
        return total;
    });
})();

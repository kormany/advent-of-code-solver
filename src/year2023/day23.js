(() => {
    function longest(input, slippery) {
        const grid = input.trim().split(/\r?\n/),
            width = grid[0].length,
            height = grid.length;
        const start = grid[0].indexOf('.'),
            end = (height - 1) * width + grid.at(-1).indexOf('.');
        const directions = [
                [1, 0],
                [0, 1],
                [-1, 0],
                [0, -1]
            ],
            arrows = '>v<^';

        function neighbors(id, obey) {
            const x = id % width,
                y = Math.floor(id / width),
                slope = arrows.indexOf(grid[y][x]);
            return directions.flatMap(([dx, dy], d) => {
                if (obey && slope >= 0 && d !== slope) return [];
                const ch = grid[y + dy]?.[x + dx];
                return ch && ch !== '#' ? [(y + dy) * width + x + dx] : [];
            });
        }

        const nodes = new Set([start, end]);
        for (let y = 0; y < height; y++)
            for (let x = 0; x < width; x++) {
                const id = y * width + x;
                if (grid[y][x] !== '#' && neighbors(id, false).length !== 2)
                    nodes.add(id);
            }
        const graph = new Map();
        for (const node of nodes) {
            const edges = [];
            for (const first of neighbors(node, slippery)) {
                let prev = node,
                    cur = first,
                    length = 1;
                while (!nodes.has(cur)) {
                    const next = neighbors(cur, slippery).find(
                        id => id !== prev
                    );
                    if (next === undefined) break;
                    prev = cur;
                    cur = next;
                    length++;
                }
                if (nodes.has(cur) && cur !== node) edges.push([cur, length]);
            }
            graph.set(node, edges);
        }
        const visited = new Set([start]);
        let best = -Infinity;

        function walk(node, distance) {
            if (node === end) {
                best = Math.max(best, distance);
                return;
            }
            for (const [next, length] of graph.get(node)) {
                if (visited.has(next)) continue;
                visited.add(next);
                walk(next, distance + length);
                visited.delete(next);
            }
        }

        walk(start, 0);
        return best;
    }

    registerSolver(2023, 23, 1, function(input) {
        return longest(input, true);
    });

    registerSolver(2023, 23, 2, function(input) {
        return longest(input, false);
    });
})();

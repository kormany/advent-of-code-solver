(() => {
    const directions = [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1]
    ];
    const neg = v => v.map(n => -n);
    const equal = (a, b) => a.every((n, i) => n === b[i]);

    function walk(input, cube) {
        const [map, path] = input.trimEnd().split(/\r?\n\r?\n/),
            grid = map.split(/\r?\n/);
        const tile = (x, y) => grid[y]?.[x] || ' ';
        let x = grid[0].indexOf('.'),
            y = 0,
            direction = 0;
        const faces = new Map();
        let size;
        if (cube) {
            size = Math.sqrt(
                grid.reduce(
                    (n, row) => n + [...row].filter(c => c !== ' ').length,
                    0
                ) / 6
            );
            for (let fy = 0; fy < grid.length; fy += size)
                for (let fx = 0; fx < grid[fy].length; fx += size)
                    if (tile(fx, fy) !== ' ')
                        faces.set(`${fx / size},${fy / size}`, {
                            x: fx / size,
                            y: fy / size
                        });
            const first = faces.values().next().value;
            Object.assign(first, {
                right: [1, 0, 0],
                down: [0, 1, 0],
                normal: [0, 0, 1]
            });
            const queue = [first];
            for (let i = 0; i < queue.length; i++) {
                const face = queue[i],
                    { right: r, down: d, normal: n } = face;
                const orientations = [
                    [neg(n), d, r],
                    [r, neg(n), d],
                    [n, d, neg(r)],
                    [r, n, neg(d)]
                ];
                directions.forEach(([dx, dy], dir) => {
                    const next = faces.get(`${face.x + dx},${face.y + dy}`);
                    if (!next || next.normal) return;
                    [next.right, next.down, next.normal] = orientations[dir];
                    queue.push(next);
                });
            }
        }

        function wrap() {
            if (!cube) {
                const [dx, dy] = directions[direction];
                const width = Math.max(...grid.map(row => row.length)),
                    height = grid.length;
                let nx = x,
                    ny = y;
                do {
                    nx = (nx + dx + width) % width;
                    ny = (ny + dy + height) % height;
                } while (tile(nx, ny) === ' ');
                return [nx, ny, direction];
            }
            const face = faces.get(
                `${Math.floor(x / size)},${Math.floor(y / size)}`
            );
            const normals = [
                face.right,
                face.down,
                neg(face.right),
                neg(face.down)
            ];
            const next = [...faces.values()].find(f =>
                equal(f.normal, normals[direction])
            );
            const forward = neg(face.normal);
            const nd = [
                next.right,
                next.down,
                neg(next.right),
                neg(next.down)
            ].findIndex(v => equal(v, forward));
            let offset = direction % 2 === 0 ? y % size : x % size;
            const sourceAxis = direction % 2 === 0 ? face.down : face.right;
            const targetAxis = nd % 2 === 0 ? next.down : next.right;
            if (!equal(sourceAxis, targetAxis)) offset = size - 1 - offset;
            const local = [
                [0, offset],
                [offset, 0],
                [size - 1, offset],
                [offset, size - 1]
            ][nd];
            return [next.x * size + local[0], next.y * size + local[1], nd];
        }

        for (const command of path.match(/\d+|[LR]/g)) {
            if (command === 'L' || command === 'R') {
                direction = (direction + (command === 'R' ? 1 : 3)) % 4;
                continue;
            }
            for (let step = 0; step < Number(command); step++) {
                const [dx, dy] = directions[direction];
                let nx = x + dx,
                    ny = y + dy,
                    nd = direction;
                if (tile(nx, ny) === ' ') [nx, ny, nd] = wrap();
                if (tile(nx, ny) === '#') break;
                x = nx;
                y = ny;
                direction = nd;
            }
        }
        return 1000 * (y + 1) + 4 * (x + 1) + direction;
    }

    registerSolver(2022, 22, 1, function(input) {
        return walk(input, false);
    });

    registerSolver(2022, 22, 2, function(input) {
        return walk(input, true);
    });
})();

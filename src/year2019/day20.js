(() => {
    function solve(input, recursive) {
        const grid = input.replace(/\r/g, '').split('\n');
        const portals = new Map(),
            locations = new Map(),
            walkable = [];
        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
        ];
        const at = (x, y) => grid[y]?.[x] ?? ' ';
        for (let y = 0; y < grid.length; y++)
            for (let x = 0; x < grid[y].length; x++) {
                if (at(x, y) !== '.') continue;
                walkable.push([x, y]);
                for (const [dx, dy] of directions) {
                    const a = at(x + dx, y + dy),
                        b = at(x + 2 * dx, y + 2 * dy);
                    if (!/[A-Z]/.test(a) || !/[A-Z]/.test(b)) continue;
                    const name = dx < 0 || dy < 0 ? b + a : a + b;
                    if (!portals.has(name)) portals.set(name, []);
                    portals.get(name).push([x, y]);
                    locations.set(`${x},${y}`, name);
                }
            }
        const minX = Math.min(...walkable.map(p => p[0])),
            maxX = Math.max(...walkable.map(p => p[0]));
        const minY = Math.min(...walkable.map(p => p[1])),
            maxY = Math.max(...walkable.map(p => p[1]));
        const start = portals.get('AA')[0],
            end = portals.get('ZZ')[0];
        const queue = [[...start, 0, 0]],
            seen = new Set([`${start},0`]);

        function add(x, y, level, distance) {
            const key = `${x},${y},${level}`;
            if (!seen.has(key)) {
                seen.add(key);
                queue.push([x, y, level, distance]);
            }
        }

        for (let i = 0; i < queue.length; i++) {
            const [x, y, level, distance] = queue[i];
            if (x === end[0] && y === end[1] && level === 0) return distance;
            for (const [dx, dy] of directions) {
                const nx = x + dx,
                    ny = y + dy,
                    name = locations.get(`${nx},${ny}`);
                if (
                    at(nx, ny) === '.' &&
                    !(level > 0 && (name === 'AA' || name === 'ZZ'))
                )
                    add(nx, ny, level, distance + 1);
            }
            const name = locations.get(`${x},${y}`),
                pair = portals.get(name);
            if (pair?.length === 2) {
                const [nx, ny] = pair.find(p => p[0] !== x || p[1] !== y);
                const outer =
                    x === minX || x === maxX || y === minY || y === maxY;
                const nextLevel = recursive ? level + (outer ? -1 : 1) : 0;
                if (nextLevel >= 0) add(nx, ny, nextLevel, distance + 1);
            }
        }
        throw new Error('No route through the maze.');
    }

    const part1 = input => solve(input, false);
    const part2 = input => solve(input, true);

    registerSolver(2019, 20, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 20, 2, function(input) {
        return part2(input);
    });
})();

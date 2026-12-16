(() => {
    function schematic(input) {
        const grid = input.trim().split(/\r?\n/);
        const numbers = [];
        for (let y = 0; y < grid.length; y++) {
            for (const match of grid[y].matchAll(/\d+/g)) {
                const neighbors = [];
                for (let r = y - 1; r <= y + 1; r++) {
                    for (
                        let c = match.index - 1;
                        c <= match.index + match[0].length;
                        c++
                    ) {
                        const ch = grid[r]?.[c];
                        if (ch && !/[.\d]/.test(ch))
                            neighbors.push({ ch, key: `${r},${c}` });
                    }
                }
                numbers.push({ value: Number(match[0]), neighbors });
            }
        }
        return numbers;
    }

    registerSolver(2023, 3, 1, function(input) {
        return schematic(input)
            .filter(n => n.neighbors.length)
            .reduce((sum, n) => sum + n.value, 0);
    });

    registerSolver(2023, 3, 2, function(input) {
        const gears = new Map();
        for (const n of schematic(input)) {
            for (const neighbor of n.neighbors.filter(x => x.ch === '*')) {
                if (!gears.has(neighbor.key)) gears.set(neighbor.key, []);
                gears.get(neighbor.key).push(n.value);
            }
        }
        return [...gears.values()]
            .filter(g => g.length === 2)
            .reduce((sum, g) => sum + g[0] * g[1], 0);
    });
})();

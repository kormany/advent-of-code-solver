(() => {
    function solve(input, part) {
        const [map, moves] = input.trim().split(/\r?\n\r?\n/);
        const expansion = { '#': '##', '.': '..', 'O': '[]', '@': '@.' };
        const grid = map
            .split(/\r?\n/)
            .map(row => [
                ...(part === 1 ? row : [...row].map(c => expansion[c]).join(''))
            ]);
        let y = grid.findIndex(row => row.includes('@')),
            x = grid[y].indexOf('@');
        grid[y][x] = '.';
        const directions = {
            '^': [0, -1],
            'v': [0, 1],
            '<': [-1, 0],
            '>': [1, 0]
        };
        for (const move of moves.replace(/\s/g, '')) {
            const [dx, dy] = directions[move],
                nx = x + dx,
                ny = y + dy,
                boxes = new Map();

            function collect(a, b) {
                const c = grid[b]?.[a];
                if (c === '#' || c === undefined) return false;
                if (c === '.') return true;
                if (c === ']') a--;
                const key = `${a},${b}`;
                if (boxes.has(key)) return true;
                const wide = grid[b][a] === '[';
                boxes.set(key, { a, b, wide });
                if (wide && dx === 1) return collect(a + 2, b);
                if (wide && dx === -1) return collect(a - 1, b);
                return (
                    collect(a + dx, b + dy) &&
                    (!wide || collect(a + 1 + dx, b + dy))
                );
            }

            if (!collect(nx, ny)) continue;
            for (const { a, b, wide } of boxes.values()) {
                grid[b][a] = '.';
                if (wide) grid[b][a + 1] = '.';
            }
            for (const { a, b, wide } of boxes.values()) {
                grid[b + dy][a + dx] = wide ? '[' : 'O';
                if (wide) grid[b + dy][a + dx + 1] = ']';
            }
            x = nx;
            y = ny;
        }
        let sum = 0;
        for (let b = 0; b < grid.length; b++)
            for (let a = 0; a < grid[b].length; a++)
                if ('O['.includes(grid[b][a])) sum += 100 * b + a;
        return sum;
    }

    registerSolver(2024, 15, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 15, 2, function(input) {
        return solve(input, 2);
    });
})();

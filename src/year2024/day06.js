(() => {
    function solve(input, part) {
        const grid = input.trim().split(/\r?\n/);
        const width = grid[0].length,
            height = grid.length;
        const startY = grid.findIndex(row => row.includes('^'));
        const startX = grid[startY].indexOf('^');
        const directions = [
            [0, -1],
            [1, 0],
            [0, 1],
            [-1, 0]
        ];

        function walk(obstacle = -1) {
            let x = startX,
                y = startY,
                direction = 0;
            const states = new Uint8Array(width * height * 4),
                visited = new Set();
            while (true) {
                const cell = y * width + x,
                    state = cell * 4 + direction;
                if (states[state]) return { loop: true, visited };
                states[state] = 1;
                visited.add(cell);
                const [dx, dy] = directions[direction],
                    nx = x + dx,
                    ny = y + dy;
                if (nx < 0 || nx >= width || ny < 0 || ny >= height)
                    return { loop: false, visited };
                if (grid[ny][nx] === '#' || ny * width + nx === obstacle)
                    direction = (direction + 1) % 4;
                else {
                    x = nx;
                    y = ny;
                }
            }
        }

        const original = walk();
        if (part === 1) return original.visited.size;
        let count = 0;
        for (const cell of original.visited)
            if (cell !== startY * width + startX && walk(cell).loop) count++;
        return count;
    }

    registerSolver(2024, 6, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 6, 2, function(input) {
        return solve(input, 2);
    });
})();

(() => {
    function solve(input) {
        let grid = input
            .trim()
            .split(/\r?\n/)
            .map(s => [...s]);
        const h = grid.length,
            w = grid[0].length;
        for (let step = 1; ; step++) {
            let moved = false;
            for (const [ch, dy, dx] of [
                ['>', 0, 1],
                ['v', 1, 0]
            ]) {
                const next = grid.map(row => row.slice());
                for (let r = 0; r < h; r++)
                    for (let c = 0; c < w; c++) {
                        const y = (r + dy) % h,
                            x = (c + dx) % w;
                        if (grid[r][c] === ch && grid[y][x] === '.') {
                            next[r][c] = '.';
                            next[y][x] = ch;
                            moved = true;
                        }
                    }
                grid = next;
            }
            if (!moved) return step;
        }
    }

    registerSolver(2021, 25, 1, function(input) {
        return solve(input, 1);
    });
})();

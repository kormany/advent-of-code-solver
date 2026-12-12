(() => {
    function solve(input, stuck) {
        let grid = input.trim().split(/\r?\n/)
            .map(row => [...row].map(c => c === '#'));
        const height = grid.length, width = grid[0].length;

        function corners() {
            for (const y of [0, height - 1])
                for (const x of [0, width - 1])
                    grid[y][x] = true;
        }
        if (stuck) corners();
        for (let step = 0; step < 100; step++) {
            grid = grid.map((row, y) => row.map((on, x) => {
                let neighbors = 0;
                for (let dy = -1; dy <= 1; dy++)
                    for (let dx = -1; dx <= 1; dx++) {
                        if ((dx || dy) && grid[y + dy]?.[x + dx])
                            neighbors++;
                    }
                return neighbors === 3 || (on && neighbors === 2);
            }));
            if (stuck) corners();
        }
        return grid.flat().filter(Boolean).length;
    }

    registerSolver(2015, 18, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2015, 18, 2, function(input) {
        return solve(input, true);
    });
})();

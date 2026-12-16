(() => {
    function solve(input, scenic) {
        const grid = input
            .trim()
            .split(/\r?\n/)
            .map(row => [...row].map(Number));
        let result = 0;
        for (let y = 0; y < grid.length; y++)
            for (let x = 0; x < grid[y].length; x++) {
                let visible = false,
                    score = 1;
                for (const [dx, dy] of [
                    [1, 0],
                    [-1, 0],
                    [0, 1],
                    [0, -1]
                ]) {
                    let xx = x + dx,
                        yy = y + dy,
                        distance = 0,
                        blocked = false;
                    while (grid[yy]?.[xx] !== undefined) {
                        distance++;
                        if (grid[yy][xx] >= grid[y][x]) {
                            blocked = true;
                            break;
                        }
                        xx += dx;
                        yy += dy;
                    }
                    visible ||= !blocked;
                    score *= distance;
                }
                if (scenic) result = Math.max(result, score);
                else if (visible) result++;
            }
        return result;
    }

    registerSolver(2022, 8, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2022, 8, 2, function(input) {
        return solve(input, true);
    });
})();

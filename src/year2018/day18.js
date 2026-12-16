(() => {
    function simulate(input, target) {
        let grid = input
            .trim()
            .split(/\r?\n/)
            .map(row => [...row]);
        const seen = new Map();
        for (let minute = 0; minute < target; minute++) {
            const key = grid.map(row => row.join('')).join('\n');
            if (seen.has(key)) {
                const period = minute - seen.get(key);
                minute += Math.floor((target - minute) / period) * period;
                if (minute === target) break;
            } else seen.set(key, minute);
            grid = grid.map((row, y) =>
                row.map((cell, x) => {
                    let trees = 0,
                        yards = 0;
                    for (let dy = -1; dy <= 1; dy++)
                        for (let dx = -1; dx <= 1; dx++) {
                            if (!dx && !dy) continue;
                            const neighbor = grid[y + dy]?.[x + dx];
                            if (neighbor === '|') trees++;
                            if (neighbor === '#') yards++;
                        }
                    if (cell === '.') return trees >= 3 ? '|' : '.';
                    if (cell === '|') return yards >= 3 ? '#' : '|';
                    return trees && yards ? '#' : '.';
                })
            );
        }
        const cells = grid.flat();
        return (
            cells.filter(c => c === '|').length *
            cells.filter(c => c === '#').length
        );
    }

    registerSolver(2018, 18, 1, function(input) {
        return simulate(input, 10);
    });

    registerSolver(2018, 18, 2, function(input) {
        return simulate(input, 1000000000);
    });
})();

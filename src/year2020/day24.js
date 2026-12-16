(() => {
    const directions = {
        e: [1, 0],
        w: [-1, 0],
        ne: [1, -1],
        nw: [0, -1],
        se: [0, 1],
        sw: [-1, 1]
    };

    function initial(input) {
        const black = new Set();
        for (const line of input.trim().split(/\r?\n/)) {
            let x = 0,
                y = 0;
            for (const token of line.match(/se|sw|ne|nw|e|w/g)) {
                const [dx, dy] = directions[token];
                x += dx;
                y += dy;
            }
            const key = x + ',' + y;
            if (black.has(key)) black.delete(key);
            else black.add(key);
        }
        return black;
    }

    function evolve(input) {
        let black = initial(input);
        for (let day = 0; day < 100; day++) {
            const counts = new Map();
            for (const key of black) {
                const [x, y] = key.split(',').map(Number);
                for (const [dx, dy] of Object.values(directions)) {
                    const neighbor = x + dx + ',' + (y + dy);
                    counts.set(neighbor, (counts.get(neighbor) || 0) + 1);
                }
            }
            black = new Set(
                [...counts]
                    .filter(
                        ([key, count]) =>
                            count === 2 || (count === 1 && black.has(key))
                    )
                    .map(([key]) => key)
            );
        }
        return black.size;
    }

    registerSolver(2020, 24, 1, function(input) {
        return initial(input).size;
    });

    registerSolver(2020, 24, 2, function(input) {
        return evolve(input);
    });
})();

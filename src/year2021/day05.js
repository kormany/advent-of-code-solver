(() => {
    function solve(input, part) {
        const counts = new Map();
        for (const line of input.trim().split(/\r?\n/)) {
            const [x1, y1, x2, y2] = line.match(/-?\d+/g).map(Number);
            if (part === 1 && x1 !== x2 && y1 !== y2) continue;
            const dx = Math.sign(x2 - x1),
                dy = Math.sign(y2 - y1);
            const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
            for (let i = 0; i <= steps; i++) {
                const key = `${x1 + i * dx},${y1 + i * dy}`;
                counts.set(key, (counts.get(key) || 0) + 1);
            }
        }
        return [...counts.values()].filter(n => n >= 2).length;
    }

    registerSolver(2021, 5, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 5, 2, function(input) {
        return solve(input, 2);
    });
})();

(() => {
    function sand(input, floor) {
        const occupied = new Set();
        let bottom = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            const points = line
                .split(' -> ')
                .map(p => p.split(',').map(Number));
            for (let i = 1; i < points.length; i++) {
                let [x, y] = points[i - 1];
                const [tx, ty] = points[i];
                while (true) {
                    occupied.add(`${x},${y}`);
                    bottom = Math.max(bottom, y);
                    if (x === tx && y === ty) break;
                    x += Math.sign(tx - x);
                    y += Math.sign(ty - y);
                }
            }
        }
        let count = 0;
        while (!occupied.has('500,0')) {
            let x = 500,
                y = 0;
            while (true) {
                if (!floor && y > bottom) return count;
                const next = [0, -1, 1].find(
                    dx =>
                        !(floor && y + 1 === bottom + 2) &&
                        !occupied.has(`${x + dx},${y + 1}`)
                );
                if (next === undefined) {
                    occupied.add(`${x},${y}`);
                    count++;
                    break;
                }
                x += next;
                y++;
            }
        }
        return count;
    }

    registerSolver(2022, 14, 1, function(input) {
        return sand(input, false);
    });

    registerSolver(2022, 14, 2, function(input) {
        return sand(input, true);
    });
})();

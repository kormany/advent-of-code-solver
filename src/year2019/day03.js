(() => {
    function trace(wire) {
        const visited = new Map();
        const directions = { R: [1, 0], L: [-1, 0], U: [0, 1], D: [0, -1] };
        let x = 0,
            y = 0,
            steps = 0;
        for (const move of wire.split(',')) {
            const [dx, dy] = directions[move[0]];
            for (let i = 0; i < Number(move.slice(1)); i++) {
                x += dx;
                y += dy;
                steps++;
                const key = `${x},${y}`;
                if (!visited.has(key)) visited.set(key, steps);
            }
        }
        return visited;
    }

    function solve(input, combined) {
        const [first, second] = input.trim().split(/\r?\n/).map(trace);
        let best = Infinity;
        for (const [key, steps] of first) {
            if (!second.has(key) || key === '0,0') continue;
            const [x, y] = key.split(',').map(Number);
            best = Math.min(
                best,
                combined ? steps + second.get(key) : Math.abs(x) + Math.abs(y)
            );
        }
        return best;
    }

    const part1 = input => solve(input, false);
    const part2 = input => solve(input, true);

    registerSolver(2019, 3, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 3, 2, function(input) {
        return part2(input);
    });
})();

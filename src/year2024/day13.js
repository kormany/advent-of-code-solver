(() => {
    function solve(input, part) {
        let total = 0n;
        for (const block of input.trim().split(/\r?\n\r?\n/)) {
            let [ax, ay, bx, by, x, y] = block.match(/\d+/g).map(BigInt);
            if (part === 2) {
                x += 10000000000000n;
                y += 10000000000000n;
            }
            const determinant = ax * by - ay * bx;
            if (!determinant) {
                if (part === 1) {
                    let best = null;
                    for (let a = 0n; a <= 100n; a++) {
                        for (let b = 0n; b <= 100n; b++) {
                            if (a * ax + b * bx !== x || a * ay + b * by !== y)
                                continue;
                            const cost = 3n * a + b;
                            if (best === null || cost < best) best = cost;
                        }
                    }
                    if (best !== null) total += best;
                } else if (ax * y === ay * x && bx * y === by * x) {
                    throw new Error(
                        'Parallel button vectors require a separate ' +
                        'integer optimization.'
                    );
                }
                continue;
            }
            const na = x * by - y * bx,
                nb = ax * y - ay * x;
            if (na % determinant || nb % determinant) continue;
            const a = na / determinant,
                b = nb / determinant;
            if (a < 0n || b < 0n || (part === 1 && (a > 100n || b > 100n)))
                continue;
            total += 3n * a + b;
        }
        return total.toString();
    }

    registerSolver(2024, 13, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 13, 2, function(input) {
        return solve(input, 2);
    });
})();

(() => {
    function solve(input, allSizes) {
        const serial = Number(input.trim()),
            size = 300;
        const sums = Array.from(
            { length: size + 1 },
            () => new Int32Array(size + 1)
        );
        for (let y = 1; y <= size; y++)
            for (let x = 1; x <= size; x++) {
                const rack = x + 10;
                const power =
                    (Math.floor(((rack * y + serial) * rack) / 100) % 10) - 5;
                sums[y][x] =
                    power +
                    sums[y - 1][x] +
                    sums[y][x - 1] -
                    sums[y - 1][x - 1];
            }
        let best = -Infinity,
            answer;
        for (
            let side = allSizes ? 1 : 3;
            side <= (allSizes ? size : 3);
            side++
        ) {
            for (let y = side; y <= size; y++)
                for (let x = side; x <= size; x++) {
                    const power =
                        sums[y][x] -
                        sums[y - side][x] -
                        sums[y][x - side] +
                        sums[y - side][x - side];
                    if (power > best) {
                        best = power;
                        answer = [
                            x - side + 1,
                            y - side + 1,
                            ...(allSizes ? [side] : [])
                        ].join(',');
                    }
                }
        }
        return answer;
    }

    registerSolver(2018, 11, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2018, 11, 2, function(input) {
        return solve(input, true);
    });
})();

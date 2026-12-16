(() => {
    function lagoon(input, encoded) {
        const directions = {
            R: [1n, 0n],
            D: [0n, 1n],
            L: [-1n, 0n],
            U: [0n, -1n]
        };
        let x = 0n,
            y = 0n,
            area = 0n,
            perimeter = 0n;
        for (const line of input.trim().split(/\r?\n/)) {
            let [direction, distance, color] = line.split(/\s+/);
            if (encoded) {
                direction = 'RDLU'[Number(color[7])];
                distance = '0x' + color.slice(2, 7);
            }
            const length = BigInt(distance);
            const [dx, dy] = directions[direction];
            const nx = x + dx * length,
                ny = y + dy * length;
            area += x * ny - y * nx;
            perimeter += length;
            x = nx;
            y = ny;
        }
        return String(((area < 0n ? -area : area) + perimeter) / 2n + 1n);
    }

    registerSolver(2023, 18, 1, function(input) {
        return lagoon(input, false);
    });

    registerSolver(2023, 18, 2, function(input) {
        return lagoon(input, true);
    });
})();

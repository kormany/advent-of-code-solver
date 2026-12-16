(() => {
    const width = 101;
    const height = 103;

    function mod(value, divisor) {
        return ((value % divisor) + divisor) % divisor;
    }

    function parseRobots(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => line.match(/-?\d+/g).map(Number));
    }

    function getPositions(robots, seconds) {
        return robots.map(([x, y, vx, vy]) => [
            mod(x + vx * seconds, width),
            mod(y + vy * seconds, height)
        ]);
    }

    function solvePart1(input) {
        const robots = parseRobots(input);
        const positions = getPositions(robots, 100);

        const middleX = Math.floor(width / 2);
        const middleY = Math.floor(height / 2);

        const quadrants = [0, 0, 0, 0];

        for (const [x, y] of positions) {
            if (x === middleX || y === middleY) {
                continue;
            }

            const quadrant = (x > middleX ? 1 : 0) + (y > middleY ? 2 : 0);

            quadrants[quadrant]++;
        }

        return quadrants.reduce((product, count) => product * count, 1);
    }

    function solvePart2(input) {
        const robots = parseRobots(input);
        const grid = new Uint8Array(width * height);

        let bestTime = 0;
        let bestScore = -1;

        for (let seconds = 0; seconds < width * height; seconds++) {
            grid.fill(0);

            const positions = getPositions(robots, seconds);

            for (const [x, y] of positions) {
                grid[y * width + x] = 1;
            }

            let score = 0;

            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const index = y * width + x;

                    if (!grid[index]) {
                        continue;
                    }

                    if (x + 1 < width && grid[index + 1]) {
                        score++;
                    }

                    if (y + 1 < height && grid[index + width]) {
                        score++;
                    }
                }
            }

            if (score > bestScore) {
                bestScore = score;
                bestTime = seconds;
            }
        }

        return bestTime;
    }

    registerSolver(2024, 14, 1, function(input) {
        return solvePart1(input);
    });

    registerSolver(2024, 14, 2, function(input) {
        return solvePart2(input);
    });
})();

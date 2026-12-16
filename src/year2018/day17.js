(() => {
    function simulate(input) {
        const clay = new Set(),
            flowing = new Set(),
            settled = new Set();
        const key = (x, y) => `${x},${y}`;
        let minY = Infinity,
            maxY = -Infinity;
        for (const line of input.trim().split(/\r?\n/)) {
            const [, axis, fixed, start, end] = line.match(
                /([xy])=(\d+), [xy]=(\d+)\.\.(\d+)/
            );
            for (let i = Number(start); i <= Number(end); i++) {
                const x = axis === 'x' ? Number(fixed) : i,
                    y = axis === 'y' ? Number(fixed) : i;
                clay.add(key(x, y));
                minY = Math.min(minY, y);
                maxY = Math.max(maxY, y);
            }
        }
        const blocked = (x, y) => clay.has(key(x, y)) || settled.has(key(x, y));

        function fill(x, y) {
            if (y > maxY) return false;
            if (blocked(x, y)) return true;
            const position = key(x, y);
            if (flowing.has(position)) return false;
            flowing.add(position);
            if (!fill(x, y + 1)) return false;
            let left = x,
                right = x,
                leftWall = false,
                rightWall = false;
            while (true) {
                if (clay.has(key(left - 1, y))) {
                    leftWall = true;
                    break;
                }
                left--;
                flowing.add(key(left, y));
                if (!blocked(left, y + 1) && !fill(left, y + 1)) break;
            }
            while (true) {
                if (clay.has(key(right + 1, y))) {
                    rightWall = true;
                    break;
                }
                right++;
                flowing.add(key(right, y));
                if (!blocked(right, y + 1) && !fill(right, y + 1)) break;
            }
            if (leftWall && rightWall) {
                for (let i = left; i <= right; i++) {
                    flowing.delete(key(i, y));
                    settled.add(key(i, y));
                }
                return true;
            }
            return false;
        }

        fill(500, 0);
        const inRange = position => {
            const y = Number(position.split(',')[1]);
            return y >= minY && y <= maxY;
        };
        return {
            wet: [...new Set([...flowing, ...settled])].filter(inRange).length,
            still: [...settled].filter(inRange).length
        };
    }

    registerSolver(2018, 17, 1, function(input) {
        return simulate(input).wet;
    });

    registerSolver(2018, 17, 2, function(input) {
        return simulate(input).still;
    });
})();

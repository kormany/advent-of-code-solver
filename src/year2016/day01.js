(() => {
    function walk(input, firstRepeat) {
        const directions = [
            [0, 1],
            [1, 0],
            [0, -1],
            [-1, 0]
        ];
        let direction = 0,
            x = 0,
            y = 0;
        const visited = new Set(['0,0']);
        for (const instruction of input.trim().split(/,\s*/)) {
            direction = (direction + (instruction[0] === 'R' ? 1 : 3)) % 4;
            const [dx, dy] = directions[direction];
            for (let step = 0; step < Number(instruction.slice(1)); step++) {
                x += dx;
                y += dy;
                const key = `${x},${y}`;
                if (firstRepeat && visited.has(key))
                    return Math.abs(x) + Math.abs(y);
                visited.add(key);
            }
        }
        if (!firstRepeat) return Math.abs(x) + Math.abs(y);
        throw new Error('No repeated location');
    }

    registerSolver(2016, 1, 1, function(input) {
        return walk(input, false);
    });

    registerSolver(2016, 1, 2, function(input) {
        return walk(input, true);
    });
})();

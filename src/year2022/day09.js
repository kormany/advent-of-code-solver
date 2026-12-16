(() => {
    function simulate(input, length) {
        const rope = Array.from({ length }, () => [0, 0]);
        const visited = new Set(['0,0']);
        const directions = { U: [0, 1], D: [0, -1], L: [-1, 0], R: [1, 0] };
        for (const line of input.trim().split(/\r?\n/)) {
            const [direction, steps] = line.split(' ');
            const [dx, dy] = directions[direction];
            for (let step = 0; step < Number(steps); step++) {
                rope[0][0] += dx;
                rope[0][1] += dy;
                for (let i = 1; i < length; i++) {
                    const x = rope[i - 1][0] - rope[i][0];
                    const y = rope[i - 1][1] - rope[i][1];
                    if (Math.max(Math.abs(x), Math.abs(y)) > 1) {
                        rope[i][0] += Math.sign(x);
                        rope[i][1] += Math.sign(y);
                    }
                }
                visited.add(rope[length - 1].join(','));
            }
        }
        return visited.size;
    }

    registerSolver(2022, 9, 1, function(input) {
        return simulate(input, 2);
    });

    registerSolver(2022, 9, 2, function(input) {
        return simulate(input, 10);
    });
})();

(() => {
    function part1(input) {
        const output = new Aoc2019Intcode(input).drain();
        const tiles = new Map();
        for (let i = 0; i < output.length; i += 3)
            tiles.set(`${output[i]},${output[i + 1]}`, output[i + 2]);
        return [...tiles.values()].filter(tile => tile === 2).length;
    }

    function part2(input) {
        const computer = new Aoc2019Intcode(input);
        computer.memory[0] = 2;
        let score = 0,
            ball = 0,
            paddle = 0;
        while (!computer.halted) {
            const outputs = computer.drain();
            for (let i = 0; i < outputs.length; i += 3) {
                const [x, y, tile] = outputs.slice(i, i + 3);
                if (x === -1 && y === 0) score = tile;
                else if (tile === 3) paddle = x;
                else if (tile === 4) ball = x;
            }
            if (!computer.halted) computer.input.push(Math.sign(ball - paddle));
        }
        return score;
    }

    registerSolver(2019, 13, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 13, 2, function(input) {
        return part2(input);
    });
})();

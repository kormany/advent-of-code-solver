(() => {
    function parse(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => line.split(' '));
    }

    function execute(code, registers, stopAt = -1) {
        let pc = 0,
            multiplications = 0;
        const value = x => (/^-?\d+$/.test(x) ? Number(x) : registers[x] || 0);
        while (code[pc] && pc !== stopAt) {
            const [op, x, y] = code[pc];
            if (op === 'set') registers[x] = value(y);
            if (op === 'sub') registers[x] = value(x) - value(y);
            if (op === 'mul') {
                registers[x] = value(x) * value(y);
                multiplications++;
            }
            pc += op === 'jnz' && value(x) !== 0 ? value(y) : 1;
        }
        return multiplications;
    }

    registerSolver(2017, 23, 1, function(input) {
        return execute(parse(input), {});
    });

    registerSolver(2017, 23, 2, function(input) {
        const code = parse(input),
            registers = { a: 1 };
        execute(code, registers, 8);
        const increment = code.at(-2);
        if (
            increment[0] !== 'sub' ||
            increment[1] !== 'b' ||
            !/^-[1-9]\d*$/.test(increment[2])
        )
            throw new Error('Unexpected coprocessor program.');
        const step = -Number(increment[2]);
        let composites = 0;
        for (let n = registers.b; n <= registers.c; n += step) {
            for (let factor = 2; factor * factor <= n; factor++)
                if (n % factor === 0) {
                    composites++;
                    break;
                }
        }
        return composites;
    });
})();

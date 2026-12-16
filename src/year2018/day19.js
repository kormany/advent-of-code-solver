(() => {
    const operations = {
        addr: (r, a, b) => r[a] + r[b],
        addi: (r, a, b) => r[a] + b,
        mulr: (r, a, b) => r[a] * r[b],
        muli: (r, a, b) => r[a] * b,
        banr: (r, a, b) => r[a] & r[b],
        bani: (r, a, b) => r[a] & b,
        borr: (r, a, b) => r[a] | r[b],
        bori: (r, a, b) => r[a] | b,
        setr: (r, a) => r[a],
        seti: (r, a) => a,
        gtir: (r, a, b) => Number(a > r[b]),
        gtri: (r, a, b) => Number(r[a] > b),
        gtrr: (r, a, b) => Number(r[a] > r[b]),
        eqir: (r, a, b) => Number(a === r[b]),
        eqri: (r, a, b) => Number(r[a] === b),
        eqrr: (r, a, b) => Number(r[a] === r[b])
    };

    function parse(input) {
        const [header, ...lines] = input.trim().split(/\r?\n/);
        return {
            bound: Number(header.split(' ')[1]),
            program: lines.map(line => {
                const [op, ...args] = line.split(/\s+/);
                return [op, ...args.map(Number)];
            })
        };
    }

    function solve(input, initial) {
        const { bound, program } = parse(input),
            registers = [initial, 0, 0, 0, 0, 0];
        let ip = 0;
        const loop = program.findIndex(([op, a, b, c], i) => {
            const next = program[i + 1];
            return (
                op === 'mulr' &&
                next?.[0] === 'eqrr' &&
                (next[1] === c || next[2] === c) &&
                program[i + 2]?.[0] === 'addr' &&
                program[i + 4]?.[0] === 'addr' &&
                program[i + 5]?.[0] === 'addi' &&
                program[i + 6]?.[0] === 'gtrr' &&
                program[i + 10]?.[0] === 'gtrr'
            );
        });
        while (ip >= 0 && ip < program.length) {
            registers[bound] = ip;
            if (ip === loop && loop >= 0) {
                const [, , , product] = program[loop];
                const [, a, b] = program[loop + 1];
                const target = registers[a === product ? b : a];
                if (target > 0) {
                    let sum = 0;
                    for (let d = 1; d * d <= target; d++)
                        if (target % d === 0) {
                            sum += d;
                            if (d * d !== target) sum += target / d;
                        }
                    return registers[0] + sum;
                }
            }
            const [op, a, b, c] = program[ip];
            registers[c] = operations[op](registers, a, b);
            ip = registers[bound] + 1;
        }
        return registers[0];
    }

    registerSolver(2018, 19, 1, function(input) {
        return solve(input, 0);
    });

    registerSolver(2018, 19, 2, function(input) {
        return solve(input, 1);
    });
})();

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

    function solve(input, first) {
        const { bound, program } = parse(input),
            registers = [0, 0, 0, 0, 0, 0];
        const comparison = program.findIndex(
            ([op, a, b]) => op === 'eqrr' && (a === 0 || b === 0)
        );
        if (comparison < 0) throw new Error('No halt comparison found.');
        const [, a, b] = program[comparison],
            watched = a === 0 ? b : a;
        const seen = new Set();
        let last,
            ip = 0;
        const division = program.findIndex(([op, a, b, c], i) => {
            const mul = program[i + 1],
                gt = program[i + 2];
            return (
                op === 'addi' &&
                b === 1 &&
                mul?.[0] === 'muli' &&
                mul[1] === c &&
                mul[2] === 256 &&
                gt?.[0] === 'gtrr' &&
                gt[1] === mul[3] &&
                program[i + 8]?.[0] === 'setr' &&
                program[i + 8][1] === a
            );
        });
        while (ip >= 0 && ip < program.length) {
            registers[bound] = ip;
            if (ip === comparison) {
                const value = registers[watched];
                if (first) return value;
                if (seen.has(value)) return last;
                seen.add(value);
                last = value;
                registers[program[ip][3]] = 0;
            } else {
                if (ip === division && division >= 0) {
                    const counter = program[ip][1],
                        dividend = program[ip + 2][2];
                    registers[counter] = Math.floor(registers[dividend] / 256);
                }
                const [op, a, b, c] = program[ip];
                registers[c] = operations[op](registers, a, b);
            }
            ip = registers[bound] + 1;
        }
        return last;
    }

    registerSolver(2018, 21, 1, function(input) {
        return solve(input, true);
    });

    registerSolver(2018, 21, 2, function(input) {
        return solve(input, false);
    });
})();

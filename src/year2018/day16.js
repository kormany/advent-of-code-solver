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
        const lines = input.trim().split(/\r?\n/),
            samples = [];
        let i = 0;
        const numbers = line => line.match(/-?\d+/g).map(Number);
        while (i < lines.length) {
            if (!lines[i].trim()) {
                i++;
                continue;
            }
            if (!lines[i].startsWith('Before')) break;
            samples.push([
                numbers(lines[i]),
                numbers(lines[i + 1]),
                numbers(lines[i + 2])
            ]);
            i += 3;
        }
        return {
            samples,
            program: lines
                .slice(i)
                .filter(line => line.trim())
                .map(numbers)
        };
    }

    function matches([before, [opcode, a, b, c], after]) {
        return Object.keys(operations).filter(name =>
            before.every(
                (value, i) =>
                    (i === c ? operations[name](before, a, b) : value) ===
                    after[i]
            )
        );
    }

    registerSolver(2018, 16, 1, function(input) {
        return parse(input).samples.filter(
            sample => matches(sample).length >= 3
        ).length;
    });

    registerSolver(2018, 16, 2, function(input) {
        const { samples, program } = parse(input);
        const candidates = Array.from(
            { length: 16 },
            () => new Set(Object.keys(operations))
        );
        for (const sample of samples) {
            const opcode = sample[1][0],
                possible = new Set(matches(sample));
            candidates[opcode] = new Set(
                [...candidates[opcode]].filter(name => possible.has(name))
            );
        }
        const mapping = new Map();
        while (mapping.size < 16) {
            const opcode = candidates.findIndex(
                (set, i) => !mapping.has(i) && set.size === 1
            );
            if (opcode < 0) throw new Error('Opcode mapping is ambiguous.');
            const name = candidates[opcode].values().next().value;
            mapping.set(opcode, name);
            candidates.forEach((set, i) => {
                if (i !== opcode) set.delete(name);
            });
        }
        const registers = [0, 0, 0, 0];
        for (const [opcode, a, b, c] of program)
            registers[c] = operations[mapping.get(opcode)](registers, a, b);
        return registers[0];
    });
})();

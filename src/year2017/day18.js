(() => {
    function parse(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => line.split(' '));
    }

    function value(registers, token) {
        return /^-?\d+$/.test(token) ? Number(token) : registers[token] || 0;
    }

    function step(program, instruction) {
        const [op, x, y] = instruction;
        const r = program.registers;
        const a = value(r, x),
            b = value(r, y);
        if (op === 'set') r[x] = b;
        if (op === 'add') r[x] = a + b;
        if (op === 'mul') r[x] = a * b;
        if (op === 'mod') r[x] = a % b;
        program.pc += op === 'jgz' && a > 0 ? b : 1;
    }

    registerSolver(2017, 18, 1, function(input) {
        const code = parse(input),
            program = { registers: {}, pc: 0 };
        let sound;
        while (code[program.pc]) {
            const [op, x] = code[program.pc];
            if (op === 'snd') sound = value(program.registers, x);
            if (op === 'rcv' && value(program.registers, x) !== 0) return sound;
            step(program, code[program.pc]);
        }
    });

    registerSolver(2017, 18, 2, function(input) {
        const code = parse(input);
        const programs = [0, 1].map(p => ({
            registers: { p },
            pc: 0,
            queue: [],
            head: 0,
            sends: 0
        }));

        function advance(p, other) {
            const instruction = code[p.pc];
            if (!instruction) return false;
            const [op, x] = instruction;
            if (op === 'rcv') {
                if (p.head === p.queue.length) return false;
                p.registers[x] = p.queue[p.head++];
                p.pc++;
            } else if (op === 'snd') {
                other.queue.push(value(p.registers, x));
                p.sends++;
                p.pc++;
            } else step(p, instruction);
            return true;
        }

        while (true) {
            const a = advance(programs[0], programs[1]);
            const b = advance(programs[1], programs[0]);
            if (!a && !b) return programs[1].sends;
        }
    });
})();

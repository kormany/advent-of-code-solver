(() => {
    function parse(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => {
                const [op, arg] = line.split(' ');
                return [op, Number(arg)];
            });
    }

    function run(program, flip = -1) {
        let pc = 0,
            acc = 0;
        const visited = new Set();
        while (pc >= 0 && pc < program.length && !visited.has(pc)) {
            visited.add(pc);
            let [op, arg] = program[pc];
            if (pc === flip) op = op === 'jmp' ? 'nop' : 'jmp';
            if (op === 'acc') acc += arg;
            pc += op === 'jmp' ? arg : 1;
        }
        return { acc, terminated: pc === program.length };
    }

    function repair(input) {
        const program = parse(input);
        for (let i = 0; i < program.length; i++) {
            if (program[i][0] === 'acc') continue;
            const result = run(program, i);
            if (result.terminated) return result.acc;
        }
        throw new Error('No repair found.');
    }

    registerSolver(2020, 8, 1, function(input) {
        return run(parse(input)).acc;
    });

    registerSolver(2020, 8, 2, function(input) {
        return repair(input);
    });
})();

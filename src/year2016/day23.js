(() => {
    function run(input, initial) {
        const code = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.split(' '));
        const registers = { a: initial, b: 0, c: 0, d: 0 };
        const isRegister = x => Object.hasOwn(registers, x);
        const value = x => (isRegister(x) ? registers[x] : Number(x));
        let ip = 0;
        while (ip >= 0 && ip < code.length) {
            const [op, x, y] = code[ip];
            const block = code.slice(ip, ip + 6);
            if (
                block.length === 6 &&
                block[0][0] === 'cpy' &&
                block[1][0] === 'inc' &&
                block[2][0] === 'dec' &&
                block[3][0] === 'jnz' &&
                block[4][0] === 'dec' &&
                block[5][0] === 'jnz'
            ) {
                const source = block[0][1],
                    counter = block[0][2],
                    target = block[1][1],
                    outer = block[4][1];
                if (
                    [counter, target, outer].every(isRegister) &&
                    new Set([counter, target, outer]).size === 3 &&
                    ![counter, target, outer].includes(source) &&
                    block[2][1] === counter &&
                    block[3][1] === counter &&
                    block[3][2] === '-2' &&
                    block[5][1] === outer &&
                    block[5][2] === '-5' &&
                    value(source) > 0 &&
                    registers[outer] > 0
                ) {
                    registers[target] += value(source) * registers[outer];
                    registers[counter] = 0;
                    registers[outer] = 0;
                    ip += 6;
                    continue;
                }
            }
            if (op === 'cpy' && isRegister(y)) registers[y] = value(x);
            else if (op === 'inc' && isRegister(x)) registers[x]++;
            else if (op === 'dec' && isRegister(x)) registers[x]--;
            else if (op === 'jnz' && value(x) !== 0) {
                ip += value(y);
                continue;
            } else if (op === 'tgl') {
                const target = code[ip + value(x)];
                if (target)
                    target[0] =
                        target.length === 2
                            ? target[0] === 'inc'
                                ? 'dec'
                                : 'inc'
                            : target[0] === 'jnz'
                              ? 'cpy'
                              : 'jnz';
            }
            ip++;
        }
        return registers.a;
    }

    registerSolver(2016, 23, 1, function(input) {
        return run(input, 7);
    });

    registerSolver(2016, 23, 2, function(input) {
        return run(input, 12);
    });
})();

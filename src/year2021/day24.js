(() => {
    function solve(input, part) {
        const blocks = input
            .trim()
            .split(/\r?\n(?=inp )/)
            .map(block => block.split(/\r?\n/));
        const digits = [],
            stack = [];
        for (let i = 0; i < blocks.length; i++) {
            const block = blocks[i];
            if (block.length !== 18 || block[4].split(' ')[1] !== 'z')
                throw new Error('Unexpected MONAD block.');
            const divisor = Number(block[4].split(' ')[2]),
                offset = Number(block[5].split(' ')[2]),
                extra = Number(block[15].split(' ')[2]);
            if (divisor === 1) stack.push([i, extra]);
            else if (divisor === 26 && stack.length) {
                const [j, previous] = stack.pop(),
                    delta = previous + offset;
                for (
                    let n = part === 1 ? 9 : 1;
                    n >= 1 && n <= 9;
                    n += part === 1 ? -1 : 1
                )
                    if (n + delta >= 1 && n + delta <= 9) {
                        digits[j] = n;
                        digits[i] = n + delta;
                        break;
                    }
            } else throw new Error('Unexpected MONAD stack operation.');
        }
        if (stack.length || digits.filter(Boolean).length !== blocks.length)
            throw new Error('No valid model number.');
        const registers = { w: 0, x: 0, y: 0, z: 0 };
        let index = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            const [op, a, b] = line.split(' '),
                v = registers[b] ?? Number(b);
            switch (op) {
                case 'inp':
                    registers[a] = digits[index++];
                    break;
                case 'add':
                    registers[a] += v;
                    break;
                case 'mul':
                    registers[a] *= v;
                    break;
                case 'div':
                    registers[a] = Math.trunc(registers[a] / v);
                    break;
                case 'mod':
                    registers[a] %= v;
                    break;
                case 'eql':
                    registers[a] = Number(registers[a] === v);
                    break;
            }
        }
        if (registers.z !== 0)
            throw new Error('Model number failed ALU verification.');
        return digits.join('');
    }

    registerSolver(2021, 24, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 24, 2, function(input) {
        return solve(input, 2);
    });
})();

(() => {
    function run(input, initialA) {
        const instructions = input.trim().split(/\r?\n/)
            .map(line => line.replace(',', '').split(' '));
        const registers = { a: initialA, b: 0 };
        let index = 0;
        while (index >= 0 && index < instructions.length) {
            const [op, arg, offset] = instructions[index];
            switch (op) {
                case 'hlf':
                    registers[arg] = Math.floor(registers[arg] / 2);
                    index++;
                    break;
                case 'tpl':
                    registers[arg] *= 3;
                    index++;
                    break;
                case 'inc':
                    registers[arg]++;
                    index++;
                    break;
                case 'jmp':
                    index += Number(arg);
                    break;
                case 'jie':
                    index += registers[arg] % 2 === 0 ? Number(offset) : 1;
                    break;
                case 'jio':
                    index += registers[arg] === 1 ? Number(offset) : 1;
                    break;
                default:
                    throw new Error('Unknown instruction');
            }
        }
        return registers.b;
    }

    registerSolver(2015, 23, 1, function(input) {
        return run(input, 0);
    });

    registerSolver(2015, 23, 2, function(input) {
        return run(input, 1);
    });
})();

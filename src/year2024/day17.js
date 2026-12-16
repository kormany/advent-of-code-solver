(() => {
    function solve(input, part) {
        const [a, b, c, ...program] = input.match(/\d+/g).map(BigInt);

        function run(initialA) {
            let A = initialA,
                B = b,
                C = c,
                ip = 0;
            const output = [];

            function combo(value) {
                return value === 4n
                    ? A
                    : value === 5n
                      ? B
                      : value === 6n
                        ? C
                        : value;
            }

            while (ip < program.length) {
                const opcode = Number(program[ip]),
                    operand = program[ip + 1];
                ip += 2;
                switch (opcode) {
                    case 0:
                        A >>= combo(operand);
                        break;
                    case 1:
                        B ^= operand;
                        break;
                    case 2:
                        B = combo(operand) % 8n;
                        break;
                    case 3:
                        if (A !== 0n) ip = Number(operand);
                        break;
                    case 4:
                        B ^= C;
                        break;
                    case 5:
                        output.push(combo(operand) % 8n);
                        break;
                    case 6:
                        B = A >> combo(operand);
                        break;
                    case 7:
                        C = A >> combo(operand);
                        break;
                }
            }
            return output.join(',');
        }

        if (part === 1) return run(a);
        let candidates = [0n];
        for (let i = program.length - 1; i >= 0; i--) {
            const expected = program.slice(i).join(','),
                next = [];
            for (const prefix of candidates)
                for (let digit = 0n; digit < 8n; digit++) {
                    const value = prefix * 8n + digit;
                    if (run(value) === expected) next.push(value);
                }
            candidates = next;
        }
        if (!candidates.length)
            throw new Error('No quine found by octal search.');
        return candidates.reduce((a, b) => (a < b ? a : b)).toString();
    }

    registerSolver(2024, 17, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 17, 2, function(input) {
        return solve(input, 2);
    });
})();

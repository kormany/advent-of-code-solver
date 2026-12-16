(() => {
    function business(input, rounds, divide) {
        const monkeys = input
            .trim()
            .split(/\r?\n\r?\n/)
            .map(block => {
                const lines = block.split(/\r?\n/);
                const [, operator, operand] =
                    lines[2].match(/old ([+*]) (old|\d+)/);
                return {
                    items: (lines[1].match(/\d+/g) || []).map(BigInt),
                    operator,
                    operand,
                    divisor: BigInt(lines[3].match(/\d+/)[0]),
                    yes: Number(lines[4].match(/\d+/)[0]),
                    no: Number(lines[5].match(/\d+/)[0]),
                    count: 0
                };
            });
        const modulus = monkeys.reduce((n, m) => n * m.divisor, 1n);
        for (let round = 0; round < rounds; round++) {
            for (const monkey of monkeys) {
                for (let i = 0; i < monkey.items.length; i++) {
                    const old = monkey.items[i];
                    const other =
                        monkey.operand === 'old' ? old : BigInt(monkey.operand);
                    let value =
                        monkey.operator === '+' ? old + other : old * other;
                    value = divide ? value / 3n : value % modulus;
                    monkeys[
                        value % monkey.divisor === 0n ? monkey.yes : monkey.no
                    ].items.push(value);
                    monkey.count++;
                }
                monkey.items = [];
            }
        }
        const counts = monkeys.map(m => m.count).sort((a, b) => b - a);
        return counts[0] * counts[1];
    }

    registerSolver(2022, 11, 1, function(input) {
        return business(input, 20, true);
    });

    registerSolver(2022, 11, 2, function(input) {
        return business(input, 10000, false);
    });
})();

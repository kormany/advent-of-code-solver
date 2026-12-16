(() => {
    function evaluate(numbers, operator) {
        return operator === '+'
            ? numbers.reduce((a, b) => a + b, 0n)
            : numbers.reduce((a, b) => a * b, 1n);
    }

    registerSolver(2025, 6, 1, function(input) {
        const rows = input
            .trim()
            .split(/\r?\n/)
            .map(row => row.trim().split(/\s+/));
        const operators = rows.pop();
        return operators.reduce(
            (sum, op, i) =>
                sum +
                evaluate(
                    rows.map(row => BigInt(row[i])),
                    op
                ),
            0n
        );
    });

    registerSolver(2025, 6, 2, function(input) {
        const rows = input.replace(/\r/g, '').replace(/\n+$/, '').split('\n');
        const operators = rows.pop();
        const width = Math.max(
            operators.length,
            ...rows.map(row => row.length)
        );
        let numbers = [];
        let total = 0n;
        for (let x = width - 1; x >= 0; x--) {
            const digits = rows
                .map(row => row[x] ?? ' ')
                .join('')
                .replace(/\s/g, '');
            if (digits) numbers.push(BigInt(digits));
            if (operators[x] === '+' || operators[x] === '*') {
                total += evaluate(numbers, operators[x]);
                numbers = [];
            }
        }
        return total;
    });
})();

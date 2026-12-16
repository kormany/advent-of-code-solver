(() => {
    function snafu(input) {
        const values = { '=': -2n, '-': -1n, '0': 0n, '1': 1n, '2': 2n };
        let sum = input
            .trim()
            .split(/\r?\n/)
            .reduce(
                (total, line) =>
                    total + [...line].reduce((n, c) => n * 5n + values[c], 0n),
                0n
            );
        if (sum === 0n) return '0';
        let result = '';
        while (sum !== 0n) {
            const digit = ((((sum + 2n) % 5n) + 5n) % 5n) - 2n;
            result = '=-012'[Number(digit + 2n)] + result;
            sum = (sum - digit) / 5n;
        }
        return result;
    }

    registerSolver(2022, 25, 1, function(input) {
        return snafu(input);
    });
})();

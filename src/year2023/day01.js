(() => {
    const words = [
        'zero',
        'one',
        'two',
        'three',
        'four',
        'five',
        'six',
        'seven',
        'eight',
        'nine'
    ];

    function solve(input, useWords) {
        let total = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            const digits = [];
            for (let i = 0; i < line.length; i++) {
                if (/\d/.test(line[i])) digits.push(Number(line[i]));
                else if (useWords) {
                    for (let n = 1; n <= 9; n++)
                        if (line.startsWith(words[n], i)) digits.push(n);
                }
            }
            total += 10 * digits[0] + digits[digits.length - 1];
        }
        return total;
    }

    registerSolver(2023, 1, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2023, 1, 2, function(input) {
        return solve(input, true);
    });
})();

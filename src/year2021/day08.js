(() => {
    function solve(input, part) {
        const sort = word => [...word].sort().join('');
        const includes = (a, b) => [...b].every(ch => a.includes(ch));
        let sum = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            const [patterns, output] = line
                .split('|')
                .map(s => s.trim().split(/\s+/).map(sort));
            if (part === 1) {
                sum += output.filter(s =>
                    [2, 3, 4, 7].includes(s.length)
                ).length;
                continue;
            }
            const digits = [];
            for (const [digit, length] of [
                [1, 2],
                [4, 4],
                [7, 3],
                [8, 7]
            ])
                digits[digit] = patterns.find(s => s.length === length);
            const six = patterns.filter(s => s.length === 6),
                five = patterns.filter(s => s.length === 5);
            digits[9] = six.find(s => includes(s, digits[4]));
            digits[0] = six.find(
                s => s !== digits[9] && includes(s, digits[1])
            );
            digits[6] = six.find(s => s !== digits[9] && s !== digits[0]);
            digits[3] = five.find(s => includes(s, digits[1]));
            digits[5] = five.find(s => includes(digits[6], s));
            digits[2] = five.find(s => s !== digits[3] && s !== digits[5]);
            sum += Number(output.map(s => digits.indexOf(s)).join(''));
        }
        return sum;
    }

    registerSolver(2021, 8, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 8, 2, function(input) {
        return solve(input, 2);
    });
})();

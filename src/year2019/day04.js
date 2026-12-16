(() => {
    function count(input, exactPair) {
        const [start, end] = input.trim().split('-').map(Number);
        let result = 0;
        for (let number = start; number <= end; number++) {
            const digits = String(number);
            if (digits.length !== 6) continue;
            if ([...digits].some((digit, i) => i > 0 && digit < digits[i - 1]))
                continue;
            const groups = digits.match(/(.)\1*/g);
            if (
                groups.some(group =>
                    exactPair ? group.length === 2 : group.length >= 2
                )
            )
                result++;
        }
        return result;
    }

    const part1 = input => count(input, false);
    const part2 = input => count(input, true);

    registerSolver(2019, 4, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 4, 2, function(input) {
        return part2(input);
    });
})();

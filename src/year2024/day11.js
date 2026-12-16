(() => {
    function solve(input, part) {
        const memo = new Map();

        function count(stone, remaining) {
            if (!remaining) return 1n;
            const key = `${stone},${remaining}`;
            if (memo.has(key)) return memo.get(key);
            const digits = stone.toString();
            let result;
            if (stone === 0n) result = count(1n, remaining - 1);
            else if (digits.length % 2 === 0) {
                const middle = digits.length / 2;
                result =
                    count(BigInt(digits.slice(0, middle)), remaining - 1) +
                    count(BigInt(digits.slice(middle)), remaining - 1);
            } else result = count(stone * 2024n, remaining - 1);
            memo.set(key, result);
            return result;
        }

        return input
            .trim()
            .split(/\s+/)
            .map(BigInt)
            .reduce(
                (sum, stone) => sum + count(stone, part === 1 ? 25 : 75),
                0n
            )
            .toString();
    }

    registerSolver(2024, 11, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 11, 2, function(input) {
        return solve(input, 2);
    });
})();

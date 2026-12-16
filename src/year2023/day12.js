(() => {
    function count(pattern, groups) {
        const memo = new Map();

        function visit(index, group, run) {
            const key = `${index},${group},${run}`;
            if (memo.has(key)) return memo.get(key);
            if (index === pattern.length) {
                if (run)
                    return Number(
                        group === groups.length - 1 && run === groups[group]
                    );
                return Number(group === groups.length);
            }
            let total = 0;
            const ch = pattern[index];
            if (ch !== '#') {
                if (!run) total += visit(index + 1, group, 0);
                else if (run === groups[group])
                    total += visit(index + 1, group + 1, 0);
            }
            if (ch !== '.' && run < groups[group])
                total += visit(index + 1, group, run + 1);
            memo.set(key, total);
            return total;
        }

        return visit(0, 0, 0);
    }

    function solve(input, repeat) {
        return input
            .trim()
            .split(/\r?\n/)
            .reduce((sum, line) => {
                const [pattern, numbers] = line.split(/\s+/);
                return (
                    sum +
                    count(
                        Array(repeat).fill(pattern).join('?'),
                        Array(repeat)
                            .fill(numbers.split(',').map(Number))
                            .flat()
                    )
                );
            }, 0);
    }

    registerSolver(2023, 12, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2023, 12, 2, function(input) {
        return solve(input, 5);
    });
})();

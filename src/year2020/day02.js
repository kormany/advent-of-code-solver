(() => {
    function solve(input, positions) {
        return input
            .trim()
            .split(/\r?\n/)
            .filter(line => {
                const [, a, b, char, password] = line.match(
                    /^(\d+)-(\d+) (\w): (\w+)$/
                );
                const min = Number(a),
                    max = Number(b);
                if (positions)
                    return (
                        (password[min - 1] === char) !==
                        (password[max - 1] === char)
                    );
                const count = [...password].filter(c => c === char).length;
                return count >= min && count <= max;
            }).length;
    }

    registerSolver(2020, 2, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2020, 2, 2, function(input) {
        return solve(input, true);
    });
})();

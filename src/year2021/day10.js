(() => {
    function inspect(line) {
        const stack = [],
            pairs = { '(': ')', '[': ']', '{': '}', '<': '>' };
        for (const c of line) {
            if (pairs[c]) stack.push(pairs[c]);
            else if (stack.pop() !== c) return { illegal: c, stack: [] };
        }
        return { illegal: null, stack };
    }

    registerSolver(2021, 10, 1, function(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .reduce(
                (sum, line) =>
                    sum +
                    ({ ')': 3, ']': 57, '}': 1197, '>': 25137 }[
                        inspect(line).illegal
                    ] || 0),
                0
            );
    });

    registerSolver(2021, 10, 2, function(input) {
        const values = { ')': 1, ']': 2, '}': 3, '>': 4 };
        const scores = input
            .trim()
            .split(/\r?\n/)
            .map(inspect)
            .filter(x => !x.illegal && x.stack.length)
            .map(x => x.stack.reverse().reduce((s, c) => s * 5 + values[c], 0))
            .sort((a, b) => a - b);
        return scores[Math.floor(scores.length / 2)];
    });
})();

(() => {
    function lists(input) {
        const left = [],
            right = [];
        for (const line of input.trim().split(/\r?\n/)) {
            const [a, b] = line.trim().split(/\s+/).map(Number);
            left.push(a);
            right.push(b);
        }
        return [left, right];
    }

    registerSolver(2024, 1, 1, function(input) {
        const [left, right] = lists(input);
        left.sort((a, b) => a - b);
        right.sort((a, b) => a - b);
        return left.reduce(
            (sum, value, i) => sum + Math.abs(value - right[i]),
            0
        );
    });

    registerSolver(2024, 1, 2, function(input) {
        const [left, right] = lists(input);
        const frequencies = new Map();
        for (const value of right)
            frequencies.set(value, (frequencies.get(value) || 0) + 1);
        return left.reduce(
            (sum, value) => sum + value * (frequencies.get(value) || 0),
            0
        );
    });
})();

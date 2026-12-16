(() => {
    function parse(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => {
                const [operation, condition] = line.split(' if ');
                const add = operation.startsWith('acc = acc + ');
                const value = BigInt(operation.match(/[+-]?\d+/)[0]);
                const comparator = condition?.includes('<') ? '<' : '>';
                const threshold = condition
                    ? BigInt(condition.match(/[+-]?\d+/)[0])
                    : null;

                return { add, value, comparator, threshold };
            });
    }

    function execute(acc, instruction) {
        const { add, value, comparator, threshold } = instruction;

        if (threshold !== null) {
            if (comparator === '<' && acc >= threshold) return acc;
            if (comparator === '>' && acc <= threshold) return acc;
        }

        return add ? acc + value : value - acc;
    }

    function reverseIntervals(intervals, instruction) {
        const { add, value, comparator, threshold } = instruction;
        const result = [];

        function push(low, high) {
            if (low <= high) result.push([low, high]);
        }

        for (const [low, high] of intervals) {
            let from = add ? low - value : value - high;
            let to = add ? high - value : value - low;

            if (threshold !== null) {
                if (comparator === '<') {
                    if (to >= threshold) to = threshold - 1n;
                    push(low >= threshold ? low : threshold, high);
                } else {
                    if (from <= threshold) from = threshold + 1n;
                    push(low, high <= threshold ? high : threshold);
                }
            }

            push(from, to);
        }

        result.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));

        const merged = [];

        for (const [low, high] of result) {
            const previous = merged.at(-1);

            if (previous && low <= previous[1] + 1n) {
                if (high > previous[1]) previous[1] = high;
            } else {
                merged.push([low, high]);
            }
        }

        return merged;
    }

    registerSolver(2026, 11, 1, function(input) {
        let acc = 2026n;

        for (const instruction of parse(input)) acc = execute(acc, instruction);

        return acc;
    });

    registerSolver(2026, 11, 2, function(input) {
        let intervals = [[2026n, 2026n]];

        for (const instruction of parse(input).reverse())
            intervals = reverseIntervals(intervals, instruction);

        return intervals.reduce(
            (sum, [low, high]) => sum + high - low + 1n,
            0n
        );
    });
})();

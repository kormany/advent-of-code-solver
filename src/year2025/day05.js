(() => {
    function parse(input) {
        const [ranges, ids = ''] = input.trim().split(/\r?\n\s*\r?\n/);
        return {
            ranges: ranges
                .split(/\r?\n/)
                .map(line => line.split('-').map(BigInt)),
            ids: ids.split(/\r?\n/).filter(Boolean).map(BigInt)
        };
    }

    registerSolver(2025, 5, 1, function(input) {
        const { ranges, ids } = parse(input);
        return ids.filter(id => ranges.some(([a, b]) => a <= id && id <= b))
            .length;
    });

    registerSolver(2025, 5, 2, function(input) {
        const { ranges } = parse(input);
        ranges.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
        let [start, end] = ranges[0];
        let total = 0n;
        for (const [a, b] of ranges.slice(1)) {
            if (a <= end + 1n) {
                if (b > end) end = b;
            } else {
                total += end - start + 1n;
                [start, end] = [a, b];
            }
        }
        return total + end - start + 1n;
    });
})();

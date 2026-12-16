(() => {
    function compare(a, b) {
        if (typeof a === 'number' && typeof b === 'number')
            return Math.sign(a - b);
        if (!Array.isArray(a)) a = [a];
        if (!Array.isArray(b)) b = [b];
        for (let i = 0; i < Math.min(a.length, b.length); i++) {
            const order = compare(a[i], b[i]);
            if (order) return order;
        }
        return Math.sign(a.length - b.length);
    }

    registerSolver(2022, 13, 1, function(input) {
        return input
            .trim()
            .split(/\r?\n\r?\n/)
            .reduce((sum, pair, i) => {
                const [a, b] = pair.split(/\r?\n/).map(JSON.parse);
                return sum + (compare(a, b) < 0 ? i + 1 : 0);
            }, 0);
    });

    registerSolver(2022, 13, 2, function(input) {
        const a = [[2]],
            b = [[6]];
        const packets = input
            .trim()
            .split(/\r?\n/)
            .filter(Boolean)
            .map(JSON.parse);
        packets.push(a, b);
        packets.sort(compare);
        return (packets.indexOf(a) + 1) * (packets.indexOf(b) + 1);
    });
})();

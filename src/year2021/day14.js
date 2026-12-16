(() => {
    function solve(input, part) {
        const [template, text] = input.trim().split(/\r?\n\s*\r?\n/);
        const rules = new Map(
            text.split(/\r?\n/).map(line => line.split(' -> '))
        );
        let pairs = new Map();
        const counts = new Map();
        const add = (map, key, n) => map.set(key, (map.get(key) || 0n) + n);
        for (const ch of template) add(counts, ch, 1n);
        for (let i = 1; i < template.length; i++)
            add(pairs, template.slice(i - 1, i + 1), 1n);
        for (let step = 0; step < (part === 1 ? 10 : 40); step++) {
            const next = new Map();
            for (const [pair, n] of pairs) {
                const ch = rules.get(pair);
                if (!ch) {
                    add(next, pair, n);
                    continue;
                }
                add(counts, ch, n);
                add(next, pair[0] + ch, n);
                add(next, ch + pair[1], n);
            }
            pairs = next;
        }
        const values = [...counts.values()].sort((a, b) =>
            a < b ? -1 : a > b ? 1 : 0
        );
        return (values.at(-1) - values[0]).toString();
    }

    registerSolver(2021, 14, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 14, 2, function(input) {
        return solve(input, 2);
    });
})();

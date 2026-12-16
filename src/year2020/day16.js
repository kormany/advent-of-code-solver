(() => {
    function parse(input) {
        const [rulesText, ownText, nearbyText] = input
            .trim()
            .split(/\r?\n\s*\r?\n/);
        const rules = rulesText.split(/\r?\n/).map(line => {
            const [name, ranges] = line.split(': ');
            return {
                name,
                ranges: ranges
                    .split(' or ')
                    .map(range => range.split('-').map(Number))
            };
        });
        const own = ownText.split(/\r?\n/)[1].split(',').map(Number);
        const nearby = nearbyText
            .split(/\r?\n/)
            .slice(1)
            .map(line => line.split(',').map(Number));
        return { rules, own, nearby };
    }

    function accepts(rule, value) {
        return rule.ranges.some(([min, max]) => value >= min && value <= max);
    }

    function errorRate(input) {
        const { rules, nearby } = parse(input);
        return nearby
            .flat()
            .filter(value => !rules.some(rule => accepts(rule, value)))
            .reduce((a, b) => a + b, 0);
    }

    function departure(input) {
        const { rules, own, nearby } = parse(input);
        const valid = [
            own,
            ...nearby.filter(ticket =>
                ticket.every(value => rules.some(rule => accepts(rule, value)))
            )
        ];
        const candidates = rules.map(rule =>
            own
                .map((_, i) => i)
                .filter(i => valid.every(ticket => accepts(rule, ticket[i])))
        );
        const assigned = new Map(),
            used = new Set();

        function search() {
            if (assigned.size === rules.length) return true;
            const remaining = rules
                .map((_, i) => i)
                .filter(i => !assigned.has(i));
            remaining.sort(
                (a, b) =>
                    candidates[a].filter(i => !used.has(i)).length -
                    candidates[b].filter(i => !used.has(i)).length
            );
            const rule = remaining[0];
            for (const column of candidates[rule]) {
                if (used.has(column)) continue;
                assigned.set(rule, column);
                used.add(column);
                if (search()) return true;
                assigned.delete(rule);
                used.delete(column);
            }
            return false;
        }

        if (!search()) throw new Error('No field assignment found.');
        let product = 1n;
        for (const [rule, column] of assigned)
            if (rules[rule].name.startsWith('departure'))
                product *= BigInt(own[column]);
        return product.toString();
    }

    registerSolver(2020, 16, 1, function(input) {
        return errorRate(input);
    });

    registerSolver(2020, 16, 2, function(input) {
        return departure(input);
    });
})();

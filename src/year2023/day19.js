(() => {
    function parse(input) {
        const [rules, parts] = input.trim().split(/\r?\n\s*\r?\n/);
        const workflows = new Map(
            rules.split(/\r?\n/).map(line => {
                const [name, body] = line.slice(0, -1).split('{');
                return [
                    name,
                    body.split(',').map(rule => {
                        const match = rule.match(/^([xmas])([<>])(\d+):(.+)$/);
                        return match
                            ? {
                                  key: match[1],
                                  op: match[2],
                                  value: Number(match[3]),
                                  target: match[4]
                              }
                            : { target: rule };
                    })
                ];
            })
        );
        return {
            workflows,
            parts:
                parts
                    ?.split(/\r?\n/)
                    .map(line =>
                        Object.fromEntries(
                            [...line.matchAll(/([xmas])=(\d+)/g)].map(m => [
                                m[1],
                                Number(m[2])
                            ])
                        )
                    ) || []
        };
    }

    registerSolver(2023, 19, 1, function(input) {
        const { workflows, parts } = parse(input);
        let sum = 0;
        for (const part of parts) {
            let name = 'in';
            while (name !== 'A' && name !== 'R') {
                name = workflows
                    .get(name)
                    .find(
                        rule =>
                            !rule.key ||
                            (rule.op === '<'
                                ? part[rule.key] < rule.value
                                : part[rule.key] > rule.value)
                    ).target;
            }
            if (name === 'A')
                sum += Object.values(part).reduce((a, b) => a + b, 0);
        }
        return sum;
    });

    registerSolver(2023, 19, 2, function(input) {
        const { workflows } = parse(input);

        function count(name, ranges) {
            if (
                Object.values(ranges).some(([lo, hi]) => lo > hi) ||
                name === 'R'
            )
                return 0;
            if (name === 'A')
                return Object.values(ranges).reduce(
                    (p, [lo, hi]) => p * (hi - lo + 1),
                    1
                );
            let total = 0,
                remaining = { ...ranges };
            for (const rule of workflows.get(name)) {
                if (!rule.key) return total + count(rule.target, remaining);
                const [lo, hi] = remaining[rule.key];
                const accepted =
                    rule.op === '<'
                        ? [lo, Math.min(hi, rule.value - 1)]
                        : [Math.max(lo, rule.value + 1), hi];
                const rejected =
                    rule.op === '<'
                        ? [Math.max(lo, rule.value), hi]
                        : [lo, Math.min(hi, rule.value)];
                total += count(rule.target, {
                    ...remaining,
                    [rule.key]: accepted
                });
                remaining[rule.key] = rejected;
                if (rejected[0] > rejected[1]) break;
            }
            return total;
        }

        return count(
            'in',
            Object.fromEntries([...'xmas'].map(key => [key, [1, 4000]]))
        );
    });
})();

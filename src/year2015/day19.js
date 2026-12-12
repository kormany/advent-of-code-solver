(() => {
    function parse(input) {
        const [rules, molecule] = input.trim().split(/\r?\n\s*\r?\n/);
        return [
            rules.split(/\r?\n/).map(line => line.split(' => ')),
            molecule.trim()
        ];
    }

    function replacements(molecule, from, to) {
        const results = [];
        for (let index = molecule.indexOf(from);
            index !== -1;
            index = molecule.indexOf(from, index + 1)) {
            results.push(molecule.slice(0, index) + to +
                molecule.slice(index + from.length));
        }
        return results;
    }

    registerSolver(2015, 19, 1, function(input) {
        const [rules, molecule] = parse(input);
        return new Set(rules.flatMap(([from, to]) =>
            replacements(molecule, from, to))).size;
    });

    registerSolver(2015, 19, 2, function(input) {
        const [rules, molecule] = parse(input);
        // Every replacement in the actual puzzle increases this
        // weighted token count by one.
        const weight = text => (text.match(/[A-Z][a-z]?|e/g) || [])
            .reduce((sum, token) => sum + (token === 'Y' ? -1 :
                ['Rn', 'Ar'].includes(token) ? 0 : 1), 0);
        if (rules.every(([from, to]) => weight(to) - weight(from) === 1))
            return weight(molecule) - 1;
        // Exact reverse search for smaller grammars, including the
        // official examples.
        const queue = [[molecule, 0]], seen = new Set([molecule]);
        for (let head = 0; head < queue.length; head++) {
            const [current, steps] = queue[head];
            if (current === 'e') return steps;
            for (const [from, to] of rules)
                for (const next of replacements(current, to, from)) {
                    if (next.length > current.length ||
                        (next !== 'e' &&
                            /e/.test(next.replace(/[A-Z][a-z]/g, ''))) ||
                        seen.has(next))
                        continue;
                    seen.add(next);
                    queue.push([next, steps + 1]);
                }
        }
        throw new Error('No synthesis found.');
    });
})();

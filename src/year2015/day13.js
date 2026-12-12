(() => {
    function solve(input, includeSelf) {
        const happiness = new Map();
        const people = new Set();
        for (const line of input.trim().split(/\r?\n/)) {
            const [, person, direction, amount, neighbor] = line.match(
    /^(\w+) would (gain|lose) (\d+) happiness units by sitting next to (\w+)\.$/
            );
            people.add(person);
            people.add(neighbor);
            happiness.set(`${person},${neighbor}`,
                Number(amount) * (direction === 'gain' ? 1 : -1));
        }
        if (includeSelf) people.add('self');
        const [first, ...others] = people;

        function pair(a, b) {
            return (happiness.get(`${a},${b}`) ?? 0) +
                (happiness.get(`${b},${a}`) ?? 0);
        }

        function search(last, remaining, total) {
            if (!remaining.length) return total + pair(last, first);
            let best = -Infinity;
            for (const next of remaining) {
                best = Math.max(best, search(
                    next,
                    remaining.filter(person => person !== next),
                    total + pair(last, next)
                ));
            }
            return best;
        }
        return search(first, others, 0);
    }

    registerSolver(2015, 13, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2015, 13, 2, function(input) {
        return solve(input, true);
    });
})();

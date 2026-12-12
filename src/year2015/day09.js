(() => {
    function solve(input, longest) {
        const distances = new Map();
        const cities = new Set();
        for (const line of input.trim().split(/\r?\n/)) {
            const [, a, b, distance] = line.match(/^(\S+) to (\S+) = (\d+)$/);
            cities.add(a);
            cities.add(b);
            distances.set(`${a},${b}`, Number(distance));
            distances.set(`${b},${a}`, Number(distance));
        }
        let best = longest ? -Infinity : Infinity;

        function visit(last, remaining, total) {
            if (remaining.length === 0) {
                best = longest ? Math.max(best, total) : Math.min(best, total);
                return;
            }
            for (const city of remaining) {
                const distance = last === null ? 0 :
                    distances.get(`${last},${city}`);
                if (distance !== undefined)
                    visit(city, remaining.filter(c => c !== city),
                        total + distance);
            }
        }
        visit(null, [...cities], 0);
        return best;
    }

    registerSolver(2015, 9, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2015, 9, 2, function(input) {
        return solve(input, true);
    });
})();

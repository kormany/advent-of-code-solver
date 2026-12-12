(() => {
    function solve(input, ranges) {
        const target = {
            children: 3,
            cats: 7,
            samoyeds: 2,
            pomeranians: 3,
            akitas: 0,
            vizslas: 0,
            goldfish: 5,
            trees: 3,
            cars: 2,
            perfumes: 1
        };
        for (const line of input.trim().split(/\r?\n/)) {
            const [, id, properties] = line.match(/^Sue (\d+): (.*)$/);
            const matches = properties.split(', ').every(property => {
                const [name, rawValue] = property.split(': ');
                const value = Number(rawValue);
                if (ranges && ['cats', 'trees'].includes(name))
                    return value > target[name];
                if (ranges && ['pomeranians', 'goldfish'].includes(name))
                    return value < target[name];
                return value === target[name];
            });
            if (matches) return Number(id);
        }
        throw new Error('No matching Sue found.');
    }

    registerSolver(2015, 16, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2015, 16, 2, function(input) {
        return solve(input, true);
    });
})();

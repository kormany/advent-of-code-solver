(() => {
    function parse(input) {
        return new Map(
            input
                .trim()
                .split(/\r?\n/)
                .map(line => line.split(')').reverse())
        );
    }

    function part1(input) {
        const parents = parse(input);
        let total = 0;
        for (let planet of parents.keys()) {
            while (parents.has(planet)) {
                planet = parents.get(planet);
                total++;
            }
        }
        return total;
    }

    function part2(input) {
        const parents = parse(input);
        const distances = new Map();
        let planet = parents.get('YOU'),
            distance = 0;
        while (planet !== undefined) {
            distances.set(planet, distance++);
            planet = parents.get(planet);
        }
        planet = parents.get('SAN');
        distance = 0;
        while (!distances.has(planet)) {
            planet = parents.get(planet);
            distance++;
        }
        return distance + distances.get(planet);
    }

    registerSolver(2019, 6, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 6, 2, function(input) {
        return part2(input);
    });
})();

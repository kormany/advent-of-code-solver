(() => {
    function parse(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => line.match(/-?\d+/g).map(Number));
    }

    function step(positions, velocities) {
        for (let i = 0; i < positions.length; i++)
            for (let j = i + 1; j < positions.length; j++) {
                const change = Math.sign(positions[j] - positions[i]);
                velocities[i] += change;
                velocities[j] -= change;
            }
        for (let i = 0; i < positions.length; i++)
            positions[i] += velocities[i];
    }

    function part1(input) {
        const moons = parse(input);
        const positions = [0, 1, 2].map(axis => moons.map(moon => moon[axis]));
        const velocities = positions.map(axis => axis.map(() => 0));
        for (let i = 0; i < 1000; i++)
            for (let axis = 0; axis < 3; axis++)
                step(positions[axis], velocities[axis]);
        return moons.reduce(
            (sum, _, i) =>
                sum +
                positions.reduce((s, a) => s + Math.abs(a[i]), 0) *
                    velocities.reduce((s, a) => s + Math.abs(a[i]), 0),
            0
        );
    }

    function gcd(a, b) {
        return b === 0n ? a : gcd(b, a % b);
    }

    function part2(input) {
        const moons = parse(input);
        let result = 1n;
        for (let axis = 0; axis < 3; axis++) {
            const initial = moons.map(moon => moon[axis]),
                positions = [...initial],
                velocities = initial.map(() => 0);
            let count = 0;
            do {
                step(positions, velocities);
                count++;
            } while (
                positions.some(
                    (p, i) => p !== initial[i] || velocities[i] !== 0
                )
            );
            const period = BigInt(count);
            result = (result / gcd(result, period)) * period;
        }
        return result.toString();
    }

    registerSolver(2019, 12, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 12, 2, function(input) {
        return part2(input);
    });
})();

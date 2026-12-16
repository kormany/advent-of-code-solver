(() => {
    function calculateDistance(input) {
        const waypoints = 'roygbv';
        const length = waypoints.length;
        let sumDistance = 0;
        let currentPositionIdx = 0;

        for (const instruction of input.trim()) {
            for (let i = 1; i <= length; i++) {
                if (
                    waypoints[(currentPositionIdx + i) % length] === instruction
                ) {
                    currentPositionIdx = (currentPositionIdx + i) % length;
                    sumDistance += i;
                    break;
                }
            }
        }

        return sumDistance;
    }

    registerSolver(2026, 2, 1, function(input) {
        return calculateDistance(input);
    });

    registerSolver(2026, 2, 2, function(input) {
        const waypointFrequencies = new Map([
            ['r', 0],
            ['v', 0],
            ['b', 0],
            ['g', 0],
            ['y', 0],
            ['o', 0]
        ]);

        for (const instruction of input.trim()) {
            waypointFrequencies.set(
                instruction,
                (waypointFrequencies.get(instruction) ?? 0) + 1
            );
        }

        let program = '';

        for (const [waypoint, frequency] of waypointFrequencies) {
            program += waypoint.repeat(frequency);
        }

        return calculateDistance(program);
    });
})();

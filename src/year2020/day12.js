(() => {
    function navigate(input, waypointMode) {
        let x = 0,
            y = 0,
            dx = waypointMode ? 10 : 1,
            dy = waypointMode ? 1 : 0;
        const directions = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] };
        for (const line of input.trim().split(/\r?\n/)) {
            const action = line[0],
                amount = Number(line.slice(1));
            if (action === 'F') {
                x += dx * amount;
                y += dy * amount;
            } else if (action === 'L' || action === 'R') {
                let turns = ((amount / 90) * (action === 'L' ? 1 : 3)) % 4;
                while (turns--) [dx, dy] = [-dy, dx];
            } else {
                const [sx, sy] = directions[action];
                if (waypointMode) {
                    dx += sx * amount;
                    dy += sy * amount;
                } else {
                    x += sx * amount;
                    y += sy * amount;
                }
            }
        }
        return Math.abs(x) + Math.abs(y);
    }

    registerSolver(2020, 12, 1, function(input) {
        return navigate(input, false);
    });

    registerSolver(2020, 12, 2, function(input) {
        return navigate(input, true);
    });
})();

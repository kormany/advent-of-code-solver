(() => {
    function solve(input, brightness) {
        const lights = new Uint32Array(1000 * 1000);
        for (const line of input.trim().split(/\r?\n/)) {
            const [, action, x1, y1, x2, y2] = line.match(
                /^(turn on|turn off|toggle) (\d+),(\d+) through (\d+),(\d+)$/
            );
            for (let y = Number(y1); y <= Number(y2); y++) {
                for (let x = Number(x1); x <= Number(x2); x++) {
                    const index = y * 1000 + x;
                    if (brightness) {
                        if (action === 'turn on') lights[index]++;
                        else if (action === 'toggle') lights[index] += 2;
                        else lights[index] = Math.max(0, lights[index] - 1);
                    } else {
                        if (action === 'turn on') lights[index] = 1;
                        else if (action === 'turn off') lights[index] = 0;
                        else lights[index] = 1 - lights[index];
                    }
                }
            }
        }
        return lights.reduce((sum, value) => sum + value, 0);
    }

    registerSolver(2015, 6, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2015, 6, 2, function(input) {
        return solve(input, true);
    });
})();

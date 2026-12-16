(() => {
    function solve(input, part) {
        const [xmin, xmax, ymin, ymax] = input.match(/-?\d+/g).map(Number);
        let best = -Infinity,
            count = 0;
        for (let vx = Math.min(0, xmin); vx <= Math.max(0, xmax); vx++)
            for (let vy = ymin; vy <= -ymin - 1; vy++) {
                let x = 0,
                    y = 0,
                    dx = vx,
                    dy = vy,
                    peak = 0;
                while (y >= ymin || dy > 0) {
                    x += dx;
                    y += dy;
                    peak = Math.max(peak, y);
                    dx -= Math.sign(dx);
                    dy--;
                    if (x >= xmin && x <= xmax && y >= ymin && y <= ymax) {
                        count++;
                        best = Math.max(best, peak);
                        break;
                    }
                    if ((x < xmin && dx <= 0) || (x > xmax && dx >= 0)) break;
                }
            }
        return part === 1 ? best : count;
    }

    registerSolver(2021, 17, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 17, 2, function(input) {
        return solve(input, 2);
    });
})();

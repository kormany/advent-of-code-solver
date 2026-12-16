(() => {
    function fuel(input, progressive) {
        const positions = input.trim().split(',').map(Number);
        let best = Infinity;
        for (
            let target = Math.min(...positions);
            target <= Math.max(...positions);
            target++
        ) {
            let total = 0;
            for (const position of positions) {
                const distance = Math.abs(position - target);
                total += progressive
                    ? (distance * (distance + 1)) / 2
                    : distance;
            }
            best = Math.min(best, total);
        }
        return best;
    }

    registerSolver(2021, 7, 1, function(input) {
        return fuel(input, false);
    });

    registerSolver(2021, 7, 2, function(input) {
        return fuel(input, true);
    });
})();

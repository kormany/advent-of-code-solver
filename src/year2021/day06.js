(() => {
    function population(input, days) {
        const counts = Array(9).fill(0);
        for (const timer of input.trim().split(',').map(Number))
            counts[timer]++;
        for (let day = 0; day < days; day++) {
            const newborn = counts.shift();
            counts[6] += newborn;
            counts.push(newborn);
        }
        return counts.reduce((sum, n) => sum + n, 0);
    }

    registerSolver(2021, 6, 1, function(input) {
        return population(input, 80);
    });

    registerSolver(2021, 6, 2, function(input) {
        return population(input, 256);
    });
})();

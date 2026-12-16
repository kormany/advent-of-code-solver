(() => {
    function countIncreases(input, gap) {
        const depths = input.trim().split(/\s+/).map(Number);
        let count = 0;
        for (let i = gap; i < depths.length; i++) {
            if (depths[i] > depths[i - gap]) count++;
        }
        return count;
    }

    registerSolver(2021, 1, 1, function(input) {
        return countIncreases(input, 1);
    });

    registerSolver(2021, 1, 2, function(input) {
        return countIncreases(input, 3);
    });
})();

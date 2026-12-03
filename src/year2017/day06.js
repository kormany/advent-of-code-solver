(() => {
    function redistribute(input) {
        const banks = input.trim().split(/\s+/).map(Number);
        const seen = new Map();
        let cycles = 0;
        while (!seen.has(banks.join(','))) {
            seen.set(banks.join(','), cycles++);
            let index = banks.indexOf(Math.max(...banks));
            let blocks = banks[index];
            banks[index] = 0;
            while (blocks-- > 0) {
                index = (index + 1) % banks.length;
                banks[index]++;
            }
        }
        return [cycles, cycles - seen.get(banks.join(','))];
    }

    registerSolver(2017, 6, 1, function(input) {
        return redistribute(input)[0];
    });

    registerSolver(2017, 6, 2, function(input) {
        return redistribute(input)[1];
    });

})();

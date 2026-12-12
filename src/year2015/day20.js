(() => {
    function solve(input, multiplier, limit) {
        const target = Number(input.trim());
        const maxHouse = Math.ceil(target / multiplier);
        const presents = new Float64Array(maxHouse + 1);
        for (let elf = 1; elf <= maxHouse; elf++) {
            const last = Math.min(maxHouse, elf * limit);
            for (let house = elf; house <= last; house += elf)
                presents[house] += elf * multiplier;
        }
        for (let house = 1; house <= maxHouse; house++) {
            if (presents[house] >= target) return house;
        }
        throw new Error('No matching house');
    }

    registerSolver(2015, 20, 1, function(input) {
        return solve(input, 10, Infinity);
    });

    registerSolver(2015, 20, 2, function(input) {
        return solve(input, 11, 50);
    });
})();

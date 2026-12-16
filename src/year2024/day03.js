(() => {
    function sum(input, conditional) {
        let enabled = true,
            total = 0;
        for (const match of input.matchAll(
            /mul\((\d{1,3}),(\d{1,3})\)|do\(\)|don't\(\)/g
        )) {
            if (match[0] === 'do()') enabled = true;
            else if (match[0] === "don't()") enabled = false;
            else if (!conditional || enabled)
                total += Number(match[1]) * Number(match[2]);
        }
        return total;
    }

    registerSolver(2024, 3, 1, function(input) {
        return sum(input, false);
    });

    registerSolver(2024, 3, 2, function(input) {
        return sum(input, true);
    });
})();

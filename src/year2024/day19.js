(() => {
    function solve(input, part) {
        const [patterns, designs] = input.trim().split(/\r?\n\r?\n/),
            towels = patterns.split(/,\s*/);
        let sum = 0n;
        for (const design of designs.split(/\r?\n/)) {
            const ways = Array(design.length + 1).fill(0n);
            ways[0] = 1n;
            for (let i = 0; i < design.length; i++)
                if (ways[i])
                    for (const towel of towels)
                        if (design.startsWith(towel, i))
                            ways[i + towel.length] += ways[i];
            sum += part === 1 ? (ways.at(-1) > 0n ? 1n : 0n) : ways.at(-1);
        }
        return sum.toString();
    }

    registerSolver(2024, 19, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 19, 2, function(input) {
        return solve(input, 2);
    });
})();

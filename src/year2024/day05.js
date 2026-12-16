(() => {
    function solve(input, part) {
        const [rulesText, updatesText] = input.trim().split(/\r?\n\r?\n/);
        const rules = rulesText
            .split(/\r?\n/)
            .map(line => line.split('|').map(Number));
        let total = 0;
        for (const line of updatesText.split(/\r?\n/)) {
            const pages = line.split(',').map(Number);
            const applicable = rules.filter(
                ([a, b]) => pages.includes(a) && pages.includes(b)
            );
            const valid = applicable.every(
                ([a, b]) => pages.indexOf(a) < pages.indexOf(b)
            );
            if (valid && part === 1)
                total += pages[Math.floor(pages.length / 2)];
            if (!valid && part === 2) {
                const remaining = new Set(pages),
                    ordered = [];
                while (remaining.size) {
                    const next = [...remaining].find(
                        page =>
                            !applicable.some(
                                ([a, b]) => b === page && remaining.has(a)
                            )
                    );
                    if (next === undefined)
                        throw new Error('Cyclic ordering rules.');
                    ordered.push(next);
                    remaining.delete(next);
                }
                total += ordered[Math.floor(ordered.length / 2)];
            }
        }
        return total;
    }

    registerSolver(2024, 5, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 5, 2, function(input) {
        return solve(input, 2);
    });
})();

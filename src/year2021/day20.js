(() => {
    function solve(input, part) {
        const [algorithm, image] = input.trim().split(/\r?\n\s*\r?\n/);
        const lookup = algorithm.replace(/\s/g, '');
        let grid = image.split(/\r?\n/).map(row => [...row]),
            outside = '.';
        for (let step = 0; step < (part === 1 ? 2 : 50); step++) {
            const next = [];
            for (let r = -1; r <= grid.length; r++) {
                const row = [];
                for (let c = -1; c <= grid[0].length; c++) {
                    let index = 0;
                    for (let dy = -1; dy <= 1; dy++)
                        for (let dx = -1; dx <= 1; dx++)
                            index =
                                index * 2 +
                                Number(
                                    (grid[r + dy]?.[c + dx] ?? outside) === '#'
                                );
                    row.push(lookup[index]);
                }
                next.push(row);
            }
            grid = next;
            outside = lookup[outside === '#' ? 511 : 0];
        }
        if (outside === '#') throw new Error('Infinite number of lit pixels.');
        return grid.flat().filter(ch => ch === '#').length;
    }

    registerSolver(2021, 20, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 20, 2, function(input) {
        return solve(input, 2);
    });
})();

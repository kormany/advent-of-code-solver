(() => {
    function solve(input, rows) {
        let row = [...input.trim()].map(tile => tile === '^');
        let safe = 0;
        for (let i = 0; i < rows; i++) {
            for (const trap of row) if (!trap) safe++;
            row = row.map(
                (_, x) => Boolean(row[x - 1]) !== Boolean(row[x + 1])
            );
        }
        return safe;
    }

    registerSolver(2016, 18, 1, function(input) {
        return solve(input, 40);
    });

    registerSolver(2016, 18, 2, function(input) {
        return solve(input, 400000);
    });
})();

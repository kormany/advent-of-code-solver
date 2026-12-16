(() => {
    function solve(input) {
        const locks = [],
            keys = [];
        for (const block of input.trim().split(/\r?\n\r?\n/)) {
            const rows = block.split(/\r?\n/),
                heights = [...rows[0]].map(
                    (_, x) => rows.filter(row => row[x] === '#').length - 1
                );
            (rows[0].includes('.') ? keys : locks).push(heights);
        }
        let count = 0;
        for (const lock of locks)
            for (const key of keys)
                if (lock.every((h, i) => h + key[i] <= 5)) count++;
        return count;
    }

    registerSolver(2024, 25, 1, function(input) {
        return solve(input);
    });
})();

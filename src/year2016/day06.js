(() => {
    function decode(input, leastCommon) {
        const lines = input.trim().split(/\r?\n/);
        let message = '';
        for (let column = 0; column < lines[0].length; column++) {
            const counts = new Map();
            for (const line of lines) {
                const letter = line[column];
                counts.set(letter, (counts.get(letter) || 0) + 1);
            }
            const sorted = [...counts].sort((a, b) =>
                leastCommon ? a[1] - b[1] : b[1] - a[1]
            );
            message += sorted[0][0];
        }
        return message;
    }

    registerSolver(2016, 6, 1, function(input) {
        return decode(input, false);
    });

    registerSolver(2016, 6, 2, function(input) {
        return decode(input, true);
    });
})();

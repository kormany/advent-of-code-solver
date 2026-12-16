(() => {
    function follow(input) {
        const rows = input.replace(/\r/g, '').split('\n');
        let x = rows[0].indexOf('|'),
            y = 0,
            dx = 0,
            dy = 1;
        let letters = '',
            steps = 0;
        const at = (x, y) => rows[y]?.[x] || ' ';
        while (at(x, y) !== ' ') {
            const tile = at(x, y);
            steps++;
            if (/[A-Z]/.test(tile)) letters += tile;
            if (tile === '+') {
                const turns =
                    dx === 0
                        ? [
                              [1, 0],
                              [-1, 0]
                          ]
                        : [
                              [0, 1],
                              [0, -1]
                          ];
                [dx, dy] = turns.find(([a, b]) => at(x + a, y + b) !== ' ');
            }
            x += dx;
            y += dy;
        }
        return { letters, steps };
    }

    registerSolver(2017, 19, 1, function(input) {
        return follow(input).letters;
    });

    registerSolver(2017, 19, 2, function(input) {
        return follow(input).steps;
    });
})();

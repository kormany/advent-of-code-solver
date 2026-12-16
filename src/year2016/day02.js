(() => {
    function decode(input, keypad, x, y) {
        const moves = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };
        let code = '';
        for (const line of input.trim().split(/\r?\n/)) {
            for (const move of line) {
                const [dx, dy] = moves[move];
                const next = keypad[y + dy]?.[x + dx];
                if (next && next !== ' ') {
                    x += dx;
                    y += dy;
                }
            }
            code += keypad[y][x];
        }
        return code;
    }

    registerSolver(2016, 2, 1, function(input) {
        return decode(input, ['123', '456', '789'], 1, 1);
    });

    registerSolver(2016, 2, 2, function(input) {
        return decode(
            input,
            ['  1  ', ' 234 ', '56789', ' ABC ', '  D  '],
            0,
            2
        );
    });
})();

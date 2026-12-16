(() => {
    function cycles(input) {
        let x = 1;
        const values = [];
        for (const line of input.trim().split(/\r?\n/)) {
            values.push(x);
            if (line.startsWith('addx ')) {
                values.push(x);
                x += Number(line.slice(5));
            }
        }
        return values;
    }

    function decode(rows) {
        const alphabet = {
            A: '.##./#..#/#..#/####/#..#/#..#',
            B: '###./#..#/###./#..#/#..#/###.',
            C: '.##./#..#/#.../#.../#..#/.##.',
            E: '####/#.../###./#.../#.../####',
            F: '####/#.../###./#.../#.../#...',
            G: '.##./#..#/#.../#.##/#..#/.###',
            H: '#..#/#..#/####/#..#/#..#/#..#',
            I: '.###/..#./..#./..#./..#./.###',
            J: '..##/...#/...#/...#/#..#/.##.',
            K: '#..#/#.#./##../#.#./#.#./#..#',
            L: '#.../#.../#.../#.../#.../####',
            O: '.##./#..#/#..#/#..#/#..#/.##.',
            P: '###./#..#/#..#/###./#.../#...',
            R: '###./#..#/#..#/###./#.#./#..#',
            S: '.###/#.../#.../.##./...#/###.',
            U: '#..#/#..#/#..#/#..#/#..#/.##.',
            Y: '#.../#.../.#.#/..#./..#./..#.',
            Z: '####/...#/..#./.#../#.../####'
        };
        const letters = Object.fromEntries(
            Object.entries(alphabet).map(([a, b]) => [b, a])
        );
        let result = '';
        for (let x = 0; x < 40; x += 5) {
            const key = rows.map(row => row.slice(x, x + 4)).join('/');
            result += letters[key] || '?';
        }
        if (result.includes('?'))
            throw new Error('Unrecognized CRT letters:\n' + rows.join('\n'));
        return result;
    }

    registerSolver(2022, 10, 1, function(input) {
        const values = cycles(input);
        return [20, 60, 100, 140, 180, 220].reduce(
            (sum, n) => sum + n * values[n - 1],
            0
        );
    });

    registerSolver(2022, 10, 2, function(input) {
        const values = cycles(input);
        const rows = Array.from({ length: 6 }, (_, y) =>
            Array.from({ length: 40 }, (_, x) =>
                Math.abs(x - values[y * 40 + x]) <= 1 ? '#' : '.'
            ).join('')
        );
        return decode(rows);
    });
})();

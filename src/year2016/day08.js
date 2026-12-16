(() => {
    function screen(input) {
        const pixels = Array.from({ length: 6 }, () => Array(50).fill(false));
        for (const line of input.trim().split(/\r?\n/)) {
            const [a, b] = line.match(/\d+/g).map(Number);
            if (line.startsWith('rect')) {
                for (let y = 0; y < b; y++)
                    for (let x = 0; x < a; x++) pixels[y][x] = true;
            } else if (line.startsWith('rotate row')) {
                const row = pixels[a].slice();
                for (let x = 0; x < 50; x++) pixels[a][(x + b) % 50] = row[x];
            } else {
                const column = pixels.map(row => row[a]);
                for (let y = 0; y < 6; y++) pixels[(y + b) % 6][a] = column[y];
            }
        }
        return pixels;
    }

    registerSolver(2016, 8, 1, function(input) {
        return screen(input).flat().filter(Boolean).length;
    });

    registerSolver(2016, 8, 2, function(input) {
        const font = {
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

        function normalize(rows) {
            let start = 0,
                end = rows[0].length;
            while (start < end && rows.every(row => row[start] === '.'))
                start++;
            while (end > start && rows.every(row => row[end - 1] === '.'))
                end--;
            return rows.map(row => row.slice(start, end)).join('/');
        }

        const lookup = new Map(
            Object.entries(font).map(([letter, shape]) => [
                normalize(shape.split('/')),
                letter
            ])
        );
        lookup.set(
            normalize(['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..']),
            'Y'
        );
        const pixels = screen(input);
        let answer = '';
        for (let x = 0; x < 50; x += 5) {
            const rows = pixels.map(row =>
                row
                    .slice(x, x + 5)
                    .map(value => (value ? '#' : '.'))
                    .join('')
            );
            if (rows.every(row => !row.includes('#'))) continue;
            const letter = lookup.get(normalize(rows));
            if (!letter)
                throw new Error(
                    'Unrecognized display letter: ' + rows.join('/')
                );
            answer += letter;
        }
        return answer;
    });
})();

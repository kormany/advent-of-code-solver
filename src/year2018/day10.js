(() => {
    function findMessage(input) {
        const points = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.match(/-?\d+/g).map(Number));

        function bounds(time) {
            const xs = points.map(([x, y, vx]) => x + vx * time);
            const ys = points.map(([x, y, vx, vy]) => y + vy * time);
            return [
                Math.min(...xs),
                Math.max(...xs),
                Math.min(...ys),
                Math.max(...ys)
            ];
        }

        const height = t => {
            const [, , low, high] = bounds(t);
            return high - low;
        };
        let low = 0,
            high = 1;
        while (height(high + 1) < height(high)) high *= 2;
        while (low < high) {
            const middle = Math.floor((low + high) / 2);
            if (height(middle + 1) < height(middle)) low = middle + 1;
            else high = middle;
        }
        const time = low;
        const [minX, maxX, minY, maxY] = bounds(time);
        const grid = Array.from({ length: maxY - minY + 1 }, () =>
            Array(maxX - minX + 1).fill('.')
        );
        for (const [x, y, vx, vy] of points)
            grid[y + vy * time - minY][x + vx * time - minX] = '#';
        return { time, grid };
    }

    function readMessage(grid) {
        const fonts = {
            A: [
                '..##..',
                '.#..#.',
                '#....#',
                '#....#',
                '#....#',
                '######',
                '#....#',
                '#....#',
                '#....#',
                '#....#'
            ],
            B: [
                '#####.',
                '#....#',
                '#....#',
                '#....#',
                '#####.',
                '#....#',
                '#....#',
                '#....#',
                '#....#',
                '#####.'
            ],
            C: [
                '.####.',
                '#....#',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '#....#',
                '.####.'
            ],
            E: [
                '######',
                '#.....',
                '#.....',
                '#.....',
                '#####.',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '######'
            ],
            F: [
                '######',
                '#.....',
                '#.....',
                '#.....',
                '#####.',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '#.....'
            ],
            G: [
                '.####.',
                '#....#',
                '#.....',
                '#.....',
                '#.....',
                '#..###',
                '#....#',
                '#....#',
                '#...##',
                '.###.#'
            ],
            H: [
                '#....#',
                '#....#',
                '#....#',
                '#....#',
                '######',
                '#....#',
                '#....#',
                '#....#',
                '#....#',
                '#....#'
            ],
            J: [
                '...###',
                '....#.',
                '....#.',
                '....#.',
                '....#.',
                '....#.',
                '....#.',
                '#...#.',
                '#...#.',
                '.###..'
            ],
            K: [
                '#....#',
                '#...#.',
                '#..#..',
                '#.#...',
                '##....',
                '##....',
                '#.#...',
                '#..#..',
                '#...#.',
                '#....#'
            ],
            L: [
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '######'
            ],
            N: [
                '#....#',
                '##...#',
                '##...#',
                '#.#..#',
                '#.#..#',
                '#..#.#',
                '#..#.#',
                '#...##',
                '#...##',
                '#....#'
            ],
            P: [
                '#####.',
                '#....#',
                '#....#',
                '#....#',
                '#####.',
                '#.....',
                '#.....',
                '#.....',
                '#.....',
                '#.....'
            ],
            R: [
                '#####.',
                '#....#',
                '#....#',
                '#....#',
                '#####.',
                '#..#..',
                '#...#.',
                '#...#.',
                '#....#',
                '#....#'
            ],
            X: [
                '#....#',
                '#....#',
                '.#..#.',
                '.#..#.',
                '..##..',
                '..##..',
                '.#..#.',
                '.#..#.',
                '#....#',
                '#....#'
            ],
            Z: [
                '######',
                '.....#',
                '.....#',
                '....#.',
                '...#..',
                '..#...',
                '.#....',
                '#.....',
                '#.....',
                '######'
            ]
        };
        const normalize = rows => {
            const width = rows[0].length;
            let start = 0,
                end = width;
            while (start < end && rows.every(row => row[start] === '.'))
                start++;
            while (end > start && rows.every(row => row[end - 1] === '.'))
                end--;
            return rows.map(row => row.slice(start, end)).join('\n');
        };
        const alphabet = new Map(
            Object.entries(fonts).map(([letter, rows]) => [
                normalize(rows),
                letter
            ])
        );
        alphabet.set(
            [
                '#...#',
                '#...#',
                '#...#',
                '#####',
                '#...#',
                '#...#',
                '#...#',
                '#...#'
            ].join('\n'),
            'H'
        );
        alphabet.set(
            ['###', '.#.', '.#.', '.#.', '.#.', '.#.', '.#.', '###'].join('\n'),
            'I'
        );
        let text = '',
            x = 0;
        while (x < grid[0].length) {
            if (grid.every(row => row[x] === '.')) {
                x++;
                continue;
            }
            const start = x;
            while (x < grid[0].length && grid.some(row => row[x] === '#')) x++;
            text +=
                alphabet.get(
                    grid.map(row => row.slice(start, x).join('')).join('\n')
                ) || '?';
        }
        if (text.includes('?'))
            throw new Error(
                'Unrecognized message:\n' +
                    grid.map(row => row.join('')).join('\n')
            );
        return text;
    }

    registerSolver(2018, 10, 1, function(input) {
        return readMessage(findMessage(input).grid);
    });

    registerSolver(2018, 10, 2, function(input) {
        return findMessage(input).time;
    });
})();

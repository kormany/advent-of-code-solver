(() => {
    const alphabet = {
        '.##./#..#/#..#/####/#..#/#..#': 'A',
        '###./#..#/###./#..#/#..#/###.': 'B',
        '.##./#..#/#.../#.../#..#/.##.': 'C',
        '####/#.../###./#.../#.../####': 'E',
        '####/#.../###./#.../#.../#...': 'F',
        '.##./#..#/#.../#.##/#..#/.###': 'G',
        '#..#/#..#/####/#..#/#..#/#..#': 'H',
        '.###/..#./..#./..#./..#./.###': 'I',
        '..##/...#/...#/...#/#..#/.##.': 'J',
        '#..#/#.#./##../#.#./#.#./#..#': 'K',
        '#.../#.../#.../#.../#.../####': 'L',
        '.##./#..#/#..#/#..#/#..#/.##.': 'O',
        '###./#..#/#..#/###./#.../#...': 'P',
        '###./#..#/#..#/###./#.#./#..#': 'R',
        '.###/#.../#.../.##./...#/###.': 'S',
        '#..#/#..#/#..#/#..#/#..#/.##.': 'U',
        '#...#/#...#/.#.#./..#../..#../..#..': 'Y',
        '####/...#/..#./.#../#.../####': 'Z'
    };

    function decode(points) {
        const coords = [...points].map(key => key.split(',').map(Number));
        const width = Math.max(...coords.map(p => p[0])) + 1,
            height = Math.max(...coords.map(p => p[1])) + 1;
        const rows = Array.from({ length: height }, (_, y) =>
            Array.from({ length: width }, (_, x) =>
                points.has(`${x},${y}`) ? '#' : '.'
            ).join('')
        );
        if (rows.join('/') === '#####/#...#/#...#/#...#/#####') return 'O';

        function normalize(pattern) {
            let start = 0,
                end = pattern[0].length;
            while (start < end && pattern.every(row => row[start] === '.'))
                start++;
            while (end > start && pattern.every(row => row[end - 1] === '.'))
                end--;
            return pattern.map(row => row.slice(start, end)).join('/');
        }

        const letters = new Map(
            Object.entries(alphabet).map(([pattern, ch]) => [
                normalize(pattern.split('/')),
                ch
            ])
        );
        let answer = '',
            start = 0;
        while (start < width) {
            if (rows.every(row => row[start] === '.')) {
                start++;
                continue;
            }
            let end = start + 1;
            while (end < width && rows.some(row => row[end] === '#')) end++;
            const letter = letters.get(
                normalize(rows.map(row => row.slice(start, end)))
            );
            if (!letter)
                throw new Error(
                    'Unrecognized folded letter:\n' +
                        rows.map(row => row.slice(start, end)).join('\n')
                );
            answer += letter;
            start = end;
        }
        return answer;
    }

    function solve(input, part) {
        const [dots, instructions] = input.trim().split(/\r?\n\s*\r?\n/);
        let points = new Set(dots.split(/\r?\n/));
        for (const instruction of instructions.split(/\r?\n/)) {
            const [, axis, value] = instruction.match(/([xy])=(\d+)/),
                fold = Number(value),
                next = new Set();
            for (const key of points) {
                let [x, y] = key.split(',').map(Number);
                if (axis === 'x' && x > fold) x = 2 * fold - x;
                if (axis === 'y' && y > fold) y = 2 * fold - y;
                next.add(`${x},${y}`);
            }
            points = next;
            if (part === 1) return points.size;
        }
        return decode(points);
    }

    registerSolver(2021, 13, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 13, 2, function(input) {
        return solve(input, 2);
    });
})();

(() => {
    function variants(pattern) {
        let rows = pattern.split('/');
        const result = [];
        for (let i = 0; i < 4; i++) {
            result.push(
                rows.join('/'),
                rows.map(row => [...row].reverse().join('')).join('/')
            );
            rows = rows.map((_, x) =>
                rows
                    .map(row => row[x])
                    .reverse()
                    .join('')
            );
        }
        return result;
    }

    function enhance(input, iterations) {
        const rules = new Map();
        for (const line of input.trim().split(/\r?\n/)) {
            const [from, to] = line.split(' => ');
            for (const variant of variants(from))
                rules.set(variant, to.split('/'));
        }
        let image = ['.#.', '..#', '###'];
        for (let i = 0; i < iterations; i++) {
            const size = image.length % 2 === 0 ? 2 : 3,
                blocks = image.length / size;
            const next = Array(blocks * (size + 1)).fill('');
            for (let y = 0; y < blocks; y++)
                for (let x = 0; x < blocks; x++) {
                    const key = image
                        .slice(y * size, (y + 1) * size)
                        .map(row => row.slice(x * size, (x + 1) * size))
                        .join('/');
                    const block = rules.get(key);
                    if (!block)
                        throw new Error('Missing enhancement rule: ' + key);
                    for (let r = 0; r < block.length; r++)
                        next[y * (size + 1) + r] += block[r];
                }
            image = next;
        }
        return image.reduce(
            (sum, row) => sum + [...row].filter(c => c === '#').length,
            0
        );
    }

    registerSolver(2017, 21, 1, function(input) {
        return enhance(input, 5);
    });

    registerSolver(2017, 21, 2, function(input) {
        return enhance(input, 18);
    });
})();

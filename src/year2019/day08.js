(() => {
    function layers(input) {
        return input.trim().match(/.{150}/g);
    }

    function part1(input) {
        const count = (layer, digit) =>
            [...layer].filter(pixel => pixel === digit).length;
        const best = layers(input).sort(
            (a, b) => count(a, '0') - count(b, '0')
        )[0];
        return count(best, '1') * count(best, '2');
    }

    function part2(input) {
        const image = layers(input);
        const pixels = Array.from({ length: 150 }, (_, i) =>
            image.map(layer => layer[i]).find(pixel => pixel !== '2')
        );
        const rows = Array.from({ length: 6 }, (_, y) =>
            pixels
                .slice(y * 25, y * 25 + 25)
                .map(pixel => (pixel === '1' ? '#' : '.'))
                .join('')
        );
        return Aoc2019Decode(rows);
    }

    const glyphs = {
        A: ['.##.', '#..#', '#..#', '####', '#..#', '#..#'],
        B: ['###.', '#..#', '###.', '#..#', '#..#', '###.'],
        C: ['.##.', '#..#', '#...', '#...', '#..#', '.##.'],
        E: ['####', '#...', '###.', '#...', '#...', '####'],
        F: ['####', '#...', '###.', '#...', '#...', '#...'],
        G: ['.##.', '#..#', '#...', '#.##', '#..#', '.###'],
        H: ['#..#', '#..#', '####', '#..#', '#..#', '#..#'],
        I: ['.###', '..#.', '..#.', '..#.', '..#.', '.###'],
        J: ['..##', '...#', '...#', '...#', '#..#', '.##.'],
        K: ['#..#', '#.#.', '##..', '#.#.', '#.#.', '#..#'],
        L: ['#...', '#...', '#...', '#...', '#...', '####'],
        O: ['.##.', '#..#', '#..#', '#..#', '#..#', '.##.'],
        P: ['###.', '#..#', '#..#', '###.', '#...', '#...'],
        R: ['###.', '#..#', '#..#', '###.', '#.#.', '#..#'],
        S: ['.###', '#...', '#...', '.##.', '...#', '###.'],
        U: ['#..#', '#..#', '#..#', '#..#', '#..#', '.##.'],
        Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..'],
        Z: ['####', '...#', '..#.', '.#..', '#...', '####']
    };

    function trimGlyph(rows) {
        let left = 0,
            right = rows[0].length;
        while (left < right && rows.every(row => row[left] === '.')) left++;
        while (right > left && rows.every(row => row[right - 1] === '.'))
            right--;
        return rows.map(row => row.slice(left, right)).join('/');
    }

    globalThis.Aoc2019Decode = function(rows) {
        const alphabet = new Map(
            Object.entries(glyphs).map(([letter, shape]) => [
                trimGlyph(shape),
                letter
            ])
        );
        let word = '',
            start = 0;
        while (start < rows[0].length) {
            if (rows.every(row => row[start] === '.')) {
                start++;
                continue;
            }
            let end = start + 1;
            while (end < rows[0].length && rows.some(row => row[end] === '#'))
                end++;
            const letter = alphabet.get(
                trimGlyph(rows.map(row => row.slice(start, end)))
            );
            if (!letter)
                throw new Error(
                    'Unknown registration glyph:\n' + rows.join('\n')
                );
            word += letter;
            start = end;
        }
        return word;
    };

    registerSolver(2019, 8, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 8, 2, function(input) {
        return part2(input);
    });
})();

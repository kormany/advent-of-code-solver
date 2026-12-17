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

export function decodeRegistration(rows) {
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
}

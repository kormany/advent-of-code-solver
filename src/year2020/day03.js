function count(input, right, down) {
    const rows = input.trim().split(/\r?\n/);
    let trees = 0,
        x = 0;
    for (let y = down; y < rows.length; y += down) {
        x += right;
        if (rows[y][x % rows[y].length] === '#') trees++;
    }
    return trees;
}

export function part1(input) {
    return count(input, 3, 1);
}

export function part2(input) {
    return [
        [1, 1],
        [3, 1],
        [5, 1],
        [7, 1],
        [1, 2]
    ].reduce((product, [x, y]) => product * count(input, x, y), 1);
}

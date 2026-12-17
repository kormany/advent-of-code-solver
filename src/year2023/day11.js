function distances(input, expansion) {
    const grid = input.trim().split(/\r?\n/);
    const emptyRows = grid.map(row => !row.includes('#'));
    const emptyColumns = [...grid[0]].map((_, x) =>
        grid.every(row => row[x] !== '#')
    );
    const galaxies = [];
    let yOffset = 0;
    for (let y = 0; y < grid.length; y++) {
        let xOffset = 0;
        for (let x = 0; x < grid[y].length; x++) {
            if (grid[y][x] === '#')
                galaxies.push([x + xOffset, y + yOffset]);
            if (emptyColumns[x]) xOffset += expansion - 1;
        }
        if (emptyRows[y]) yOffset += expansion - 1;
    }
    let sum = 0;
    for (let i = 0; i < galaxies.length; i++)
        for (let j = 0; j < i; j++) {
            sum +=
                Math.abs(galaxies[i][0] - galaxies[j][0]) +
                Math.abs(galaxies[i][1] - galaxies[j][1]);
        }
    return sum;
}

export function part1(input) {
    return distances(input, 2);
}

export function part2(input) {
    return distances(input, 1000000);
}

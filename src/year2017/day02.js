function rows(input) {
    return input
        .trim()
        .split(/\r?\n/)
        .map(line => line.trim().split(/\s+/).map(Number));
}

export function part1(input) {
    return rows(input).reduce(
        (sum, row) => sum + Math.max(...row) - Math.min(...row),
        0
    );
}

export function part2(input) {
    let sum = 0;
    for (const row of rows(input)) {
        for (let i = 0; i < row.length; i++) {
            for (let j = 0; j < row.length; j++) {
                if (i !== j && row[i] % row[j] === 0)
                    sum += row[i] / row[j];
            }
        }
    }
    return sum;
}

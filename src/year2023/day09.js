function extrapolate(input, backwards) {
    return input
        .trim()
        .split(/\r?\n/)
        .reduce((sum, line) => {
            let row = line.trim().split(/\s+/).map(Number);
            const edges = [];
            while (row.length && row.some(n => n !== 0)) {
                edges.push(backwards ? row[0] : row.at(-1));
                row = row.slice(1).map((n, i) => n - row[i]);
            }
            return (
                sum +
                edges.reduceRight(
                    (value, edge) =>
                        backwards ? edge - value : edge + value,
                    0
                )
            );
        }, 0);
}

export function part1(input) {
    return extrapolate(input, false);
}

export function part2(input) {
    return extrapolate(input, true);
}

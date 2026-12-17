function pairs(input) {
    return input
        .trim()
        .split(/\r?\n/)
        .map(line => line.split(/[-,]/).map(Number));
}

export function part1(input) {
    return pairs(input).filter(
        ([a, b, c, d]) => (a <= c && b >= d) || (c <= a && d >= b)
    ).length;
}

export function part2(input) {
    return pairs(input).filter(([a, b, c, d]) => a <= d && c <= b).length;
}

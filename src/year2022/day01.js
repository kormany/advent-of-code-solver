function calories(input) {
    return input
        .trim()
        .split(/\r?\n\s*\r?\n/)
        .map(group =>
            group
                .split(/\s+/)
                .map(Number)
                .reduce((sum, n) => sum + n, 0)
        );
}

export function part1(input) {
    return Math.max(...calories(input));
}

export function part2(input) {
    return calories(input)
        .sort((a, b) => b - a)
        .slice(0, 3)
        .reduce((sum, n) => sum + n, 0);
}

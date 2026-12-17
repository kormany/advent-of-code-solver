function count(input, normalize) {
    return input
        .trim()
        .split(/\r?\n/)
        .filter(line => {
            const words = line.trim().split(/\s+/).map(normalize);
            return new Set(words).size === words.length;
        }).length;
}

export function part1(input) {
    return count(input, word => word);
}

export function part2(input) {
    return count(input, word => [...word].sort().join(''));
}

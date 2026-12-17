function sum(value, ignoreRed) {
    if (typeof value === 'number') return value;
    if (Array.isArray(value))
        return value.reduce((total, item) =>
            total + sum(item, ignoreRed), 0);
    if (value !== null && typeof value === 'object') {
        const values = Object.values(value);
        if (ignoreRed && values.includes('red')) return 0;
        return values.reduce((total, item) =>
            total + sum(item, ignoreRed), 0);
    }
    return 0;
}

export function part1(input) {
    return sum(JSON.parse(input), false);
}

export function part2(input) {
    return sum(JSON.parse(input), true);
}

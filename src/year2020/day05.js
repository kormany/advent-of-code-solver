function seats(input) {
    return input
        .trim()
        .split(/\s+/)
        .map(pass =>
            parseInt(pass.replace(/[FL]/g, '0').replace(/[BR]/g, '1'), 2)
        );
}

function missing(input) {
    const ids = seats(input).sort((a, b) => a - b);
    for (let i = 1; i < ids.length; i++) {
        if (ids[i] - ids[i - 1] === 2) return ids[i] - 1;
    }
    throw new Error('Missing seat not found.');
}

export function part1(input) {
    return Math.max(...seats(input));
}

export function part2(input) {
    return missing(input);
}

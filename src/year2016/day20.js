function solve(input) {
    const ranges = input
        .trim()
        .split(/\r?\n/)
        .map(line => line.split('-').map(Number))
        .sort((a, b) => a[0] - b[0]);
    const limit = 2 ** 32;
    let next = 0;
    let first = null;
    let allowed = 0;
    for (const [low, high] of ranges) {
        if (low > next) {
            first ??= next;
            allowed += low - next;
        }
        next = Math.max(next, high + 1);
    }
    if (next < limit) {
        first ??= next;
        allowed += limit - next;
    }
    return { first, allowed };
}

export function part1(input) {
    return solve(input).first;
}

export function part2(input) {
    return solve(input).allowed;
}

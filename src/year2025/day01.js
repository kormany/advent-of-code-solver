function solve(input, countClicks) {
    let position = 50;
    let zeros = 0;
    for (const line of input.trim().split(/\r?\n/)) {
        const direction = line[0] === 'L' ? -1 : 1;
        const distance = Number(line.slice(1));
        for (let step = 0; step < distance; step++) {
            position = (position + direction + 100) % 100;
            if (countClicks && position === 0) zeros++;
        }
        if (!countClicks && position === 0) zeros++;
    }
    return zeros;
}

export function part1(input) {
    return solve(input, false);
}

export function part2(input) {
    return solve(input, true);
}

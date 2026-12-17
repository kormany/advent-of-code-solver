function solve(input, extraDisc) {
    const discs = input
        .trim()
        .split(/\r?\n/)
        .map(line => {
            const [id, positions, , start] = line.match(/\d+/g).map(Number);
            return { id, positions, start };
        });
    if (extraDisc)
        discs.push({ id: discs.length + 1, positions: 11, start: 0 });
    let time = 0;
    let step = 1;

    function gcd(a, b) {
        return b === 0 ? a : gcd(b, a % b);
    }

    for (const { id, positions, start } of discs) {
        const limit = positions / gcd(step, positions);
        let attempts = 0;
        while ((time + id + start) % positions !== 0) {
            if (++attempts >= limit)
                throw new Error('No alignment possible.');
            time += step;
        }
        step = (step / gcd(step, positions)) * positions;
    }
    return time;
}

export function part1(input) {
    return solve(input, false);
}

export function part2(input) {
    return solve(input, true);
}

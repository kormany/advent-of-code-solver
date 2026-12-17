function population(input, days) {
    const counts = Array(9).fill(0);
    for (const timer of input.trim().split(',').map(Number))
        counts[timer]++;
    for (let day = 0; day < days; day++) {
        const newborn = counts.shift();
        counts[6] += newborn;
        counts.push(newborn);
    }
    return counts.reduce((sum, n) => sum + n, 0);
}

export function part1(input) {
    return population(input, 80);
}

export function part2(input) {
    return population(input, 256);
}

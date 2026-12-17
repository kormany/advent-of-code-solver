export function part1(input) {
    return input
        .trim()
        .split(/\s+/)
        .map(Number)
        .reduce((sum, mass) => sum + Math.floor(mass / 3) - 2, 0);
}

export function part2(input) {
    let total = 0;
    for (const mass of input.trim().split(/\s+/).map(Number)) {
        let fuel = Math.floor(mass / 3) - 2;
        while (fuel > 0) {
            total += fuel;
            fuel = Math.floor(fuel / 3) - 2;
        }
    }
    return total;
}

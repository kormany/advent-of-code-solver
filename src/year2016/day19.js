export function part1(input) {
    const count = Number(input.trim());
    let power = 1;
    while (power * 2 <= count) power *= 2;
    return 2 * (count - power) + 1;
}

export function part2(input) {
    const count = Number(input.trim());
    let power = 1;
    while (power * 3 <= count) power *= 3;
    if (count === power) return count;
    if (count <= 2 * power) return count - power;
    return 2 * count - 3 * power;
}

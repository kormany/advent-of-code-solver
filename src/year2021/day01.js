function countIncreases(input, gap) {
    const depths = input.trim().split(/\s+/).map(Number);
    let count = 0;
    for (let i = gap; i < depths.length; i++) {
        if (depths[i] > depths[i - gap]) count++;
    }
    return count;
}

export function part1(input) {
    return countIncreases(input, 1);
}

export function part2(input) {
    return countIncreases(input, 3);
}

// Advent of Code 2015 - Day 2
// https://adventofcode.com/2015/day/2

registerSolver(2015, 2, 1, function(input) {
    let total = 0;
    for (const line of input.trim().split(/\r?\n/)) {
        const [l, w, h] = line.split('x').map(Number);
        const sides = [l * w, w * h, h * l];
        total += 2 * (sides[0] + sides[1] + sides[2]) + Math.min(...sides);
    }
    return total;
});

registerSolver(2015, 2, 2, function(input) {
    let total = 0;
    for (const line of input.trim().split(/\r?\n/)) {
        const [a, b, c] = line.split('x').map(Number).sort((a, b) => a - b);
        total += 2 * (a + b) + a * b * c;
    }
    return total;
});

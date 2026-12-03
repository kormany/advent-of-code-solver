// Advent of Code 2018 - Day 1
// https://adventofcode.com/2018/day/1

registerSolver(2018, 1, 1, function(input) {
    return input.trim().split(/\s+/).map(Number).reduce((sum, change) => sum + change, 0);
});
registerSolver(2018, 1, 2, function(input) {
    const changes = input.trim().split(/\s+/).map(Number);
    const seen = new Set([0]);
    let frequency = 0;
    for (let i = 0; ; i++) {
        frequency += changes[i % changes.length];
        if (seen.has(frequency)) return frequency;
        seen.add(frequency);
    }
});

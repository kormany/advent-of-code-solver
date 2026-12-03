// Advent of Code 2019 - Day 1
// https://adventofcode.com/2019/day/1

registerSolver(2019, 1, 1, function(input) {
    return input.trim().split(/\s+/).map(Number).reduce((sum, mass) => sum + Math.floor(mass / 3) - 2, 0);
});
registerSolver(2019, 1, 2, function(input) {
    let total = 0;
    for (const mass of input.trim().split(/\s+/).map(Number)) {
        let fuel = Math.floor(mass / 3) - 2;
        while (fuel > 0) { total += fuel; fuel = Math.floor(fuel / 3) - 2; }
    }
    return total;
});

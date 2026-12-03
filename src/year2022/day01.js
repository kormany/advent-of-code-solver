// Advent of Code 2022 - Day 1
// https://adventofcode.com/2022/day/1

(() => {
    function calories(input) {
        return input.trim().split(/\r?\n\s*\r?\n/).map(group => group.split(/\s+/).map(Number).reduce((sum, n) => sum + n, 0));
    }
    registerSolver(2022, 1, 1, input => Math.max(...calories(input)));
    registerSolver(2022, 1, 2, input => calories(input).sort((a, b) => b - a).slice(0, 3).reduce((sum, n) => sum + n, 0));
})();

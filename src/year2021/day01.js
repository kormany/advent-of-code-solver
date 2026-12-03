// Advent of Code 2021 - Day 1
// https://adventofcode.com/2021/day/1

(() => {
    function countIncreases(input, gap) {
        const depths = input.trim().split(/\s+/).map(Number);
        let count = 0;
        for (let i = gap; i < depths.length; i++) {
            if (depths[i] > depths[i - gap]) count++;
        }
        return count;
    }
    registerSolver(2021, 1, 1, input => countIncreases(input, 1));
    registerSolver(2021, 1, 2, input => countIncreases(input, 3));
})();

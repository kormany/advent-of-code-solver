// Advent of Code 2020 - Day 1
// https://adventofcode.com/2020/day/1

registerSolver(2020, 1, 1, function(input) {
    const numbers = input.trim().split(/\s+/).map(Number);
    const seen = new Set();
    for (const number of numbers) {
        if (seen.has(2020 - number)) return number * (2020 - number);
        seen.add(number);
    }
    throw new Error('No matching pair');
});
registerSolver(2020, 1, 2, function(input) {
    const numbers = input.trim().split(/\s+/).map(Number);
    for (let i = 0; i < numbers.length; i++) {
        const seen = new Set();
        for (let j = i + 1; j < numbers.length; j++) {
            const missing = 2020 - numbers[i] - numbers[j];
            if (seen.has(missing)) return numbers[i] * numbers[j] * missing;
            seen.add(numbers[j]);
        }
    }
    throw new Error('No matching triple');
});

// Advent of Code 2015 - Day 1
// https://adventofcode.com/2015/day/1

registerSolver(2015, 1, 1, function(input) {
    let floor = 0;
    for (const step of input.trim()) {
        floor += step === '(' ? 1 : -1;
    }
    return floor;
});

registerSolver(2015, 1, 2, function(input) {
    let floor = 0;
    const steps = input.trim();
    for (let i = 0; i < steps.length; i++) {
        floor += steps[i] === '(' ? 1 : -1;
        if (floor === -1) return i + 1;
    }
    throw new Error('Basement was never reached.');
});

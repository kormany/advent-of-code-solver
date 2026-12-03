// Advent of Code 2015 - Day 8
// https://adventofcode.com/2015/day/8

registerSolver(2015, 8, 1, function(input) {
    let difference = 0;
    for (const line of input.trim().split(/\r?\n/)) {
        const decoded = line.slice(1, -1).replace(/\\x[0-9a-f]{2}|\\["\\]/gi, '_');
        difference += line.length - decoded.length;
    }
    return difference;
});
registerSolver(2015, 8, 2, function(input) {
    let difference = 0;
    for (const line of input.trim().split(/\r?\n/)) {
        difference += 2 + (line.match(/["\\]/g) || []).length;
    }
    return difference;
});

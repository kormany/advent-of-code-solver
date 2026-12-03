// Advent of Code 2015 - Day 5
// https://adventofcode.com/2015/day/5

registerSolver(2015, 5, 1, function(input) {
    return input.trim().split(/\r?\n/).filter(line => {
        const vowels = (line.match(/[aeiou]/g) || []).length;
        return vowels >= 3 && /(.)\1/.test(line) && !/ab|cd|pq|xy/.test(line);
    }).length;
});

registerSolver(2015, 5, 2, function(input) {
    return input.trim().split(/\r?\n/).filter(line => {
        return /(..).*\1/.test(line) && /(.).\1/.test(line);
    }).length;
});

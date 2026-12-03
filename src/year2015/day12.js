// Advent of Code 2015 - Day 12
// https://adventofcode.com/2015/day/12

(() => {
    function sum(value, ignoreRed) {
        if (typeof value === 'number') return value;
        if (Array.isArray(value)) return value.reduce((total, item) => total + sum(item, ignoreRed), 0);
        if (value !== null && typeof value === 'object') {
            const values = Object.values(value);
            if (ignoreRed && values.includes('red')) return 0;
            return values.reduce((total, item) => total + sum(item, ignoreRed), 0);
        }
        return 0;
    }
    registerSolver(2015, 12, 1, input => sum(JSON.parse(input), false));
    registerSolver(2015, 12, 2, input => sum(JSON.parse(input), true));
})();

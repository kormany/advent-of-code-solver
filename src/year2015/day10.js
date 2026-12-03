// Advent of Code 2015 - Day 10
// https://adventofcode.com/2015/day/10

(() => {
    function solve(input, rounds) {
        let sequence = input.trim();
        for (let round = 0; round < rounds; round++) {
            const next = [];
            let start = 0;
            while (start < sequence.length) {
                let end = start + 1;
                while (sequence[end] === sequence[start]) end++;
                next.push(String(end - start), sequence[start]);
                start = end;
            }
            sequence = next.join('');
        }
        return sequence.length;
    }
    registerSolver(2015, 10, 1, input => solve(input, 40));
    registerSolver(2015, 10, 2, input => solve(input, 50));
})();

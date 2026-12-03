// Advent of Code 2015 - Day 14
// https://adventofcode.com/2015/day/14

(() => {
    function parse(input) {
        return input.trim().split(/\r?\n/).map(line => {
            const [speed, flying, resting] = line.match(/\d+/g).map(Number);
            return { speed, flying, resting };
        });
    }
    function distance(reindeer, time) {
        const cycle = reindeer.flying + reindeer.resting;
        const flyingTime = Math.floor(time / cycle) * reindeer.flying + Math.min(time % cycle, reindeer.flying);
        return flyingTime * reindeer.speed;
    }
    registerSolver(2015, 14, 1, function(input) {
        return Math.max(...parse(input).map(r => distance(r, 2503)));
    });
    registerSolver(2015, 14, 2, function(input) {
        const reindeer = parse(input);
        const scores = reindeer.map(() => 0);
        for (let second = 1; second <= 2503; second++) {
            const distances = reindeer.map(r => distance(r, second));
            const lead = Math.max(...distances);
            distances.forEach((d, i) => { if (d === lead) scores[i]++; });
        }
        return Math.max(...scores);
    });
})();

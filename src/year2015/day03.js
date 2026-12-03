// Advent of Code 2015 - Day 3
// https://adventofcode.com/2015/day/3

(() => {
    function countHouses(input, walkers) {
        const positions = Array.from({ length: walkers }, () => [0, 0]);
        const visited = new Set(['0,0']);
        const directions = { '^': [0, 1], 'v': [0, -1], '>': [1, 0], '<': [-1, 0] };
        for (const [i, step] of [...input.trim()].entries()) {
            const position = positions[i % walkers];
            const [dx, dy] = directions[step];
            position[0] += dx;
            position[1] += dy;
            visited.add(position.join(','));
        }
        return visited.size;
    }
    registerSolver(2015, 3, 1, input => countHouses(input, 1));
    registerSolver(2015, 3, 2, input => countHouses(input, 2));
})();

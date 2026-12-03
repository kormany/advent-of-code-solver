(() => {
    function diagnostic(input, mode) {
        const computer = new Aoc2019Intcode(input);
        computer.input.push(mode);
        return computer.drain().at(-1);
    }
    const part1 = input => diagnostic(input, 1);
    const part2 = input => diagnostic(input, 2);

    registerSolver(2019, 9, 1, part1);
    registerSolver(2019, 9, 2, part2);
})();

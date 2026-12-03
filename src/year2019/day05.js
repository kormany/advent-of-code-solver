(() => {
    function diagnostic(input, mode) {
        const computer = new Aoc2019Intcode(input);
        computer.input.push(mode);
        return computer.drain().at(-1);
    }
    const part1 = input => diagnostic(input, 1);
    const part2 = input => diagnostic(input, 5);

    registerSolver(2019, 5, 1, part1);
    registerSolver(2019, 5, 2, part2);
})();

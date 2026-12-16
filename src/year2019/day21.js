(() => {
    function execute(input, instructions) {
        const computer = new Aoc2019Intcode(input);
        const output = computer.command(instructions.join('\n'));
        const damage = output.at(-1);
        if (damage <= 255)
            throw new Error(
                'Springdroid failed:\n' + String.fromCharCode(...output)
            );
        return damage;
    }

    const walk = [
        'NOT A J',
        'NOT B T',
        'OR T J',
        'NOT C T',
        'OR T J',
        'AND D J'
    ];
    const part1 = input => execute(input, [...walk, 'WALK']);
    const part2 = input =>
        execute(input, [
            ...walk,
            'NOT E T',
            'NOT T T',
            'OR H T',
            'AND T J',
            'RUN'
        ]);

    registerSolver(2019, 21, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 21, 2, function(input) {
        return part2(input);
    });
})();

(() => {
    function execute(input, instructions) {
        const computer=new Aoc2019Intcode(input);
        const output=computer.command(instructions.join("\n"));
        const damage=output.at(-1);
        if(damage<=255) throw new Error("Springdroid failed:\n"+String.fromCharCode(...output));
        return damage;
    }
    // Jump when any of A/B/C is a hole and D is solid.
    const walk=["NOT A J","NOT B T","OR T J","NOT C T","OR T J","AND D J"];
    const part1=input=>execute(input,[...walk,"WALK"]);
    // After landing, E or H must allow another move or jump.
    const part2=input=>execute(input,[...walk,"NOT E T","NOT T T","OR H T","AND T J","RUN"]);

    registerSolver(2019, 21, 1, part1);
    registerSolver(2019, 21, 2, part2);
})();

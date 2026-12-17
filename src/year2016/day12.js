function solve(input, initialC) {
    const program = input
        .trim()
        .split(/\r?\n/)
        .map(line => line.split(' '));
    const registers = { a: 0, b: 0, c: initialC, d: 0 };
    const value = operand =>
        operand in registers ? registers[operand] : Number(operand);
    for (let pc = 0; pc >= 0 && pc < program.length;) {
        const [op, x, y] = program[pc];
        if (op === 'cpy') registers[y] = value(x);
        if (op === 'inc') registers[x]++;
        if (op === 'dec') registers[x]--;
        if (op === 'jnz' && value(x) !== 0) pc += value(y);
        else pc++;
    }
    return registers.a;
}

export function part1(input) {
    return solve(input, 0);
}

export function part2(input) {
    return solve(input, 1);
}

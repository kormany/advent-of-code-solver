import { Intcode } from './intcode.js';

function beam(input) {
    const program = input.trim().split(',').map(Number);
    return (x, y) => {
        const computer = new Intcode(program);
        computer.input.push(x, y);
        return computer.run();
    };
}

export function part1(input) {
    const affected = beam(input);
    let count = 0;
    for (let y = 0; y < 50; y++)
        for (let x = 0; x < 50; x++) count += affected(x, y);
    return count;
}

export function part2(input) {
    const affected = beam(input);
    let x = 0;
    for (let y = 99; ; y++) {
        while (!affected(x, y)) x++;
        if (affected(x + 99, y - 99)) return 10000 * x + y - 99;
    }
}

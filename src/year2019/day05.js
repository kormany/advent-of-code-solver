import { Intcode } from './intcode.js';

function diagnostic(input, mode) {
    const computer = new Intcode(input);
    computer.input.push(mode);
    return computer.drain().at(-1);
}

export const part1 = input => diagnostic(input, 1);
export const part2 = input => diagnostic(input, 5);

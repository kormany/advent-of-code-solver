import { Intcode } from './intcode.js';

function execute(input, noun, verb) {
    const computer = new Intcode(input);
    computer.memory[1] = noun;
    computer.memory[2] = verb;
    computer.drain();
    return computer.get(0);
}

export function part1(input) {
    return execute(input, 12, 2);
}

export function part2(input) {
    for (let noun = 0; noun < 100; noun++) {
        for (let verb = 0; verb < 100; verb++) {
            if (execute(input, noun, verb) === 19690720)
                return 100 * noun + verb;
        }
    }
    throw new Error('No noun and verb found.');
}

import { Intcode } from './intcode.js';

function* permutations(values) {
    if (!values.length) {
        yield [];
        return;
    }
    for (const value of values) {
        for (const rest of permutations(
            values.filter(other => other !== value)
        ))
            yield [value, ...rest];
    }
}

function solve(input, feedback) {
    let best = -Infinity;
    for (const phases of permutations(
        feedback ? [5, 6, 7, 8, 9] : [0, 1, 2, 3, 4]
    )) {
        const amplifiers = phases.map(phase => {
            const computer = new Intcode(input);
            computer.input.push(phase);
            return computer;
        });
        amplifiers[0].input.push(0);
        let last = 0;
        while (!amplifiers[4].halted) {
            for (let i = 0; i < 5; i++) {
                const output = amplifiers[i].run();
                if (output === undefined) continue;
                amplifiers[(i + 1) % 5].input.push(output);
                if (i === 4) last = output;
            }
            if (!feedback) break;
        }
        best = Math.max(best, last);
    }
    return best;
}

export const part1 = input => solve(input, false);
export const part2 = input => solve(input, true);

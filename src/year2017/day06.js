function redistribute(input) {
    const banks = input.trim().split(/\s+/).map(Number);
    const seen = new Map();
    let cycles = 0;
    while (!seen.has(banks.join(','))) {
        seen.set(banks.join(','), cycles++);
        let index = banks.indexOf(Math.max(...banks));
        let blocks = banks[index];
        banks[index] = 0;
        while (blocks-- > 0) {
            index = (index + 1) % banks.length;
            banks[index]++;
        }
    }
    return [cycles, cycles - seen.get(banks.join(','))];
}

export function part1(input) {
    return redistribute(input)[0];
}

export function part2(input) {
    return redistribute(input)[1];
}

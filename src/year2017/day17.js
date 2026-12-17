export function part1(input) {
    const step = Number(input.trim());
    const buffer = [0];
    let position = 0;
    for (let value = 1; value <= 2017; value++) {
        position = ((position + step) % buffer.length) + 1;
        buffer.splice(position, 0, value);
    }
    return buffer[(position + 1) % buffer.length];
}

export function part2(input) {
    const step = Number(input.trim());
    let position = 0,
        afterZero = 0;
    for (let value = 1; value <= 50000000; value++) {
        position = ((position + step) % value) + 1;
        if (position === 1) afterZero = value;
    }
    return afterZero;
}

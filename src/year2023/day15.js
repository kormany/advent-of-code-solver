function hash(text) {
    let value = 0;
    for (const ch of text) value = ((value + ch.charCodeAt(0)) * 17) % 256;
    return value;
}

export function part1(input) {
    return input
        .trim()
        .split(',')
        .reduce((sum, step) => sum + hash(step), 0);
}

export function part2(input) {
    const boxes = Array.from({ length: 256 }, () => new Map());
    for (const step of input.trim().split(',')) {
        const [label, focal] = step.split(/[-=]/);
        const box = boxes[hash(label)];
        if (step.endsWith('-')) box.delete(label);
        else box.set(label, Number(focal));
    }
    return boxes.reduce(
        (sum, box, i) =>
            sum +
            [...box.values()].reduce(
                (s, focal, j) => s + (i + 1) * (j + 1) * focal,
                0
            ),
        0
    );
}

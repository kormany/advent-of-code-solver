function rearrange(input, preserveOrder) {
    const [drawing, instructions] = input
        .replace(/\r/g, '')
        .trimEnd()
        .split('\n\n');
    const rows = drawing.split('\n');
    const labels = rows.pop();
    const count = Number(labels.trim().split(/\s+/).at(-1));
    const stacks = Array.from({ length: count }, () => []);
    for (const row of rows.reverse()) {
        for (let i = 0; i < count; i++) {
            const crate = row[1 + 4 * i];
            if (crate && crate !== ' ') stacks[i].push(crate);
        }
    }
    for (const line of instructions.split('\n')) {
        const [amount, from, to] = line.match(/\d+/g).map(Number);
        const moved = stacks[from - 1].splice(-amount);
        if (!preserveOrder) moved.reverse();
        stacks[to - 1].push(...moved);
    }
    return stacks.map(stack => stack.at(-1)).join('');
}

export function part1(input) {
    return rearrange(input, false);
}

export function part2(input) {
    return rearrange(input, true);
}

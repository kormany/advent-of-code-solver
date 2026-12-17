function react(polymer) {
    const stack = [];
    for (const unit of polymer) {
        const previous = stack.at(-1);
        if (
            previous &&
            previous !== unit &&
            previous.toLowerCase() === unit.toLowerCase()
        )
            stack.pop();
        else stack.push(unit);
    }
    return stack.length;
}

export function part1(input) {
    return react(input.trim());
}

export function part2(input) {
    return Math.min(
        ...[...'abcdefghijklmnopqrstuvwxyz'].map(c =>
            react(input.trim().replace(new RegExp(c, 'gi'), ''))
        )
    );
}

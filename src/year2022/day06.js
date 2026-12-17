function marker(input, size) {
    const stream = input.trim();
    for (let end = size; end <= stream.length; end++) {
        if (new Set(stream.slice(end - size, end)).size === size)
            return end;
    }
    throw new Error('No marker found');
}

export function part1(input) {
    return marker(input, 4);
}

export function part2(input) {
    return marker(input, 14);
}

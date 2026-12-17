export function part1(input) {
    let difference = 0;
    for (const line of input.trim().split(/\r?\n/)) {
        const decoded = line.slice(1, -1)
            .replace(/\\x[0-9a-f]{2}|\\["\\]/gi, '_');
        difference += line.length - decoded.length;
    }
    return difference;
}

export function part2(input) {
    let difference = 0;
    for (const line of input.trim().split(/\r?\n/)) {
        difference += 2 + (line.match(/["\\]/g) || []).length;
    }
    return difference;
}

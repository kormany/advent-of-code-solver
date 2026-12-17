function sum(input, conditional) {
    let enabled = true,
        total = 0;
    for (const match of input.matchAll(
        /mul\((\d{1,3}),(\d{1,3})\)|do\(\)|don't\(\)/g
    )) {
        if (match[0] === 'do()') enabled = true;
        else if (match[0] === "don't()") enabled = false;
        else if (!conditional || enabled)
            total += Number(match[1]) * Number(match[2]);
    }
    return total;
}

export function part1(input) {
    return sum(input, false);
}

export function part2(input) {
    return sum(input, true);
}

function solve(input, positions) {
    return input
        .trim()
        .split(/\r?\n/)
        .filter(line => {
            const [, a, b, char, password] = line.match(
                /^(\d+)-(\d+) (\w): (\w+)$/
            );
            const min = Number(a),
                max = Number(b);
            if (positions)
                return (
                    (password[min - 1] === char) !==
                    (password[max - 1] === char)
                );
            const count = [...password].filter(c => c === char).length;
            return count >= min && count <= max;
        }).length;
}

export function part1(input) {
    return solve(input, false);
}

export function part2(input) {
    return solve(input, true);
}

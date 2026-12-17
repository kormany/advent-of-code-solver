function solve(input, everyone) {
    return input
        .trim()
        .split(/\r?\n\r?\n/)
        .reduce((sum, group) => {
            const people = group.split(/\r?\n/);
            const answers = new Set(people.join(''));
            return (
                sum +
                [...answers].filter(
                    c =>
                        !everyone ||
                        people.every(person => person.includes(c))
                ).length
            );
        }, 0);
}

export function part1(input) {
    return solve(input, false);
}

export function part2(input) {
    return solve(input, true);
}

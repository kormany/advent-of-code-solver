function games(input) {
    return input
        .trim()
        .split(/\r?\n/)
        .map(line => {
            const [label, draws] = line.split(':');
            const maximum = { red: 0, green: 0, blue: 0 };
            for (const [, count, color] of draws.matchAll(
                /(\d+) (red|green|blue)/g
            )) {
                maximum[color] = Math.max(maximum[color], Number(count));
            }
            return { id: Number(label.match(/\d+/)[0]), ...maximum };
        });
}

export function part1(input) {
    return games(input)
        .filter(g => g.red <= 12 && g.green <= 13 && g.blue <= 14)
        .reduce((sum, g) => sum + g.id, 0);
}

export function part2(input) {
    return games(input).reduce(
        (sum, g) => sum + g.red * g.green * g.blue,
        0
    );
}

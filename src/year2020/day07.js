function parse(input) {
    const rules = new Map();
    for (const line of input.trim().split(/\r?\n/)) {
        const [color, contents] = line.split(' bags contain ');
        rules.set(
            color,
            Array.from(
                contents.matchAll(/(\d+) ([a-z ]+?) bags?/g),
                match => [match[2], Number(match[1])]
            )
        );
    }
    return rules;
}

function containers(input) {
    const rules = parse(input);
    const found = new Set(['shiny gold']);
    let changed = true;
    while (changed) {
        changed = false;
        for (const [color, children] of rules) {
            if (
                !found.has(color) &&
                children.some(([child]) => found.has(child))
            ) {
                found.add(color);
                changed = true;
            }
        }
    }
    return found.size - 1;
}

function contents(input) {
    const rules = parse(input);

    function count(color) {
        return (rules.get(color) || []).reduce(
            (total, [child, amount]) => total + amount * (1 + count(child)),
            0
        );
    }

    return count('shiny gold');
}

export function part1(input) {
    return containers(input);
}

export function part2(input) {
    return contents(input);
}

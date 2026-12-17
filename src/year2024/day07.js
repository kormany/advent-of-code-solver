function solve(input, part) {
    let total = 0n;
    for (const line of input.trim().split(/\r?\n/)) {
        const [target, ...values] = line.match(/\d+/g).map(BigInt);
        const memo = new Set();

        function possible(index, value) {
            if (index === values.length) return value === target;
            const key = `${index},${value}`;
            if (memo.has(key)) return false;
            const next = values[index];
            if (
                possible(index + 1, value + next) ||
                possible(index + 1, value * next) ||
                (part === 2 &&
                    possible(index + 1, BigInt(`${value}${next}`)))
            )
                return true;
            memo.add(key);
            return false;
        }

        if (possible(1, values[0])) total += target;
    }
    return total.toString();
}

export function part1(input) {
    return solve(input, 1);
}

export function part2(input) {
    return solve(input, 2);
}

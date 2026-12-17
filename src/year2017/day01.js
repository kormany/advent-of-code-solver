function solve(input, offset) {
    const digits = input.trim().split('').map(Number);
    let total = 0;
    for (let i = 0; i < digits.length; i++) {
        if (digits[i] === digits[(i + offset) % digits.length])
            total += digits[i];
    }
    return total;
}

export function part1(input) {
    return solve(input, 1);
}

export function part2(input) {
    return solve(input, input.trim().length / 2);
}

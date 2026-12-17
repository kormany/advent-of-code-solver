function solve(input, digits) {
    let total = 0n;
    for (const bank of input.trim().split(/\r?\n/)) {
        let start = 0;
        let result = '';
        for (let remaining = digits; remaining > 0; remaining--) {
            let best = start;
            for (let i = start + 1; i <= bank.length - remaining; i++) {
                if (bank[i] > bank[best]) best = i;
            }
            result += bank[best];
            start = best + 1;
        }
        total += BigInt(result);
    }
    return total;
}

export function part1(input) {
    return solve(input, 2);
}

export function part2(input) {
    return solve(input, 12);
}

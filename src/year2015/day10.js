function solve(input, rounds) {
    let sequence = input.trim();
    for (let round = 0; round < rounds; round++) {
        const next = [];
        let start = 0;
        while (start < sequence.length) {
            let end = start + 1;
            while (sequence[end] === sequence[start]) end++;
            next.push(String(end - start), sequence[start]);
            start = end;
        }
        sequence = next.join('');
    }
    return sequence.length;
}

export function part1(input) {
    return solve(input, 40);
}

export function part2(input) {
    return solve(input, 50);
}

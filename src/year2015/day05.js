export function part1(input) {
    return input.trim().split(/\r?\n/).filter(line => {
        const vowels = (line.match(/[aeiou]/g) || []).length;
        return vowels >= 3 && /(.)\1/.test(line) && !/ab|cd|pq|xy/.test(line);
    }).length;
}

export function part2(input) {
    return input.trim().split(/\r?\n/).filter(line => {
        return /(..).*\1/.test(line) && /(.).\1/.test(line);
    }).length;
}

function reflection(rows, smudges) {
    for (let boundary = 1; boundary < rows.length; boundary++) {
        let differences = 0;
        for (
            let a = boundary - 1, b = boundary;
            a >= 0 && b < rows.length;
            a--, b++
        ) {
            for (let x = 0; x < rows[a].length; x++)
                differences += Number(rows[a][x] !== rows[b][x]);
        }
        if (differences === smudges) return boundary;
    }
    return 0;
}

function solve(input, smudges) {
    return input
        .trim()
        .split(/\r?\n\s*\r?\n/)
        .reduce((sum, block) => {
            const rows = block.split(/\r?\n/);
            const columns = [...rows[0]].map((_, x) =>
                rows.map(row => row[x]).join('')
            );
            return (
                sum +
                100 * reflection(rows, smudges) +
                reflection(columns, smudges)
            );
        }, 0);
}

export function part1(input) {
    return solve(input, 0);
}

export function part2(input) {
    return solve(input, 1);
}

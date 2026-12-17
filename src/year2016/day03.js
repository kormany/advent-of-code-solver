function valid(sides) {
    const [a, b, c] = sides.slice().sort((a, b) => a - b);
    return a + b > c;
}

function rows(input) {
    return input
        .trim()
        .split(/\r?\n/)
        .map(line => line.trim().split(/\s+/).map(Number));
}

export function part1(input) {
    return rows(input).filter(valid).length;
}

export function part2(input) {
    const triangles = rows(input);
    let count = 0;
    for (let i = 0; i < triangles.length; i += 3) {
        for (let col = 0; col < 3; col++) {
            if (
                valid([
                    triangles[i][col],
                    triangles[i + 1][col],
                    triangles[i + 2][col]
                ])
            )
                count++;
        }
    }
    return count;
}

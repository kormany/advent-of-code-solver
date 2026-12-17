import { part2 as knotHash } from './day10.js';

function grid(input) {
    return Array.from({ length: 128 }, (_, row) =>
        [...knotHash(`${input.trim()}-${row}`)].flatMap(c =>
            [...parseInt(c, 16).toString(2).padStart(4, '0')].map(Number)
        )
    );
}

export function part1(input) {
    return grid(input)
        .flat()
        .reduce((sum, bit) => sum + bit, 0);
}

export function part2(input) {
    const disk = grid(input);
    let regions = 0;
    for (let y = 0; y < 128; y++) {
        for (let x = 0; x < 128; x++) {
            if (!disk[y][x]) continue;
            regions++;
            const stack = [[x, y]];
            disk[y][x] = 0;
            while (stack.length) {
                const [a, b] = stack.pop();
                for (const [nx, ny] of [
                    [a + 1, b],
                    [a - 1, b],
                    [a, b + 1],
                    [a, b - 1]
                ]) {
                    if (disk[ny]?.[nx] === 1) {
                        disk[ny][nx] = 0;
                        stack.push([nx, ny]);
                    }
                }
            }
        }
    }
    return regions;
}

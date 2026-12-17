function shortest(input, anyLow) {
    const grid = input
        .trim()
        .split(/\r?\n/)
        .map(row => [...row]);
    let start, end;
    for (let y = 0; y < grid.length; y++)
        for (let x = 0; x < grid[y].length; x++) {
            if (grid[y][x] === 'S') {
                start = [x, y];
                grid[y][x] = 'a';
            }
            if (grid[y][x] === 'E') {
                end = [x, y];
                grid[y][x] = 'z';
            }
        }
    const queue = [[...end, 0]],
        seen = new Set([end.join(',')]);
    for (let i = 0; i < queue.length; i++) {
        const [x, y, d] = queue[i];
        if (anyLow ? grid[y][x] === 'a' : x === start[0] && y === start[1])
            return d;
        for (const [dx, dy] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
        ]) {
            const nx = x + dx,
                ny = y + dy,
                key = `${nx},${ny}`;
            const next = grid[ny]?.[nx];
            if (
                !next ||
                seen.has(key) ||
                grid[y][x].charCodeAt(0) - next.charCodeAt(0) > 1
            )
                continue;
            seen.add(key);
            queue.push([nx, ny, d + 1]);
        }
    }
    throw new Error('No path found.');
}

export function part1(input) {
    return shortest(input, false);
}

export function part2(input) {
    return shortest(input, true);
}

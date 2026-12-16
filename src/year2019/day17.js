(() => {
    function camera(input) {
        return String.fromCharCode(...new Aoc2019Intcode(input).drain())
            .trim()
            .split('\n');
    }

    function part1(input) {
        const grid = camera(input);
        let total = 0;
        for (let y = 1; y < grid.length - 1; y++)
            for (let x = 1; x < grid[y].length - 1; x++) {
                if (
                    [
                        [0, 0],
                        [1, 0],
                        [-1, 0],
                        [0, 1],
                        [0, -1]
                    ].every(([dx, dy]) =>
                        '#^v<>'.includes(grid[y + dy]?.[x + dx] ?? ' ')
                    )
                )
                    total += x * y;
            }
        return total;
    }

    function route(grid) {
        const directions = [
            [0, -1],
            [1, 0],
            [0, 1],
            [-1, 0]
        ];
        let x, y, direction;
        for (let row = 0; row < grid.length; row++)
            for (let col = 0; col < grid[row].length; col++) {
                const d = '^>v<'.indexOf(grid[row][col]);
                if (d >= 0) {
                    x = col;
                    y = row;
                    direction = d;
                }
            }
        const scaffold = (x, y) =>
            grid[y]?.[x] === '#' || '^>v<'.includes(grid[y]?.[x] ?? ' ');
        const path = [];
        while (true) {
            const left = (direction + 3) % 4,
                right = (direction + 1) % 4;
            const canTurn = d =>
                scaffold(x + directions[d][0], y + directions[d][1]);
            if (canTurn(left)) {
                direction = left;
                path.push('L');
            } else if (canTurn(right)) {
                direction = right;
                path.push('R');
            } else break;
            let steps = 0;
            const [dx, dy] = directions[direction];
            while (scaffold(x + dx, y + dy)) {
                x += dx;
                y += dy;
                steps++;
            }
            path.push(String(steps));
        }
        return path;
    }

    function compress(path) {
        function search(index, main, functions) {
            if (main.join(',').length > 20) return null;
            if (index === path.length) return { main, functions };
            for (let i = 0; i < functions.length; i++) {
                const sequence = functions[i];
                if (sequence.every((token, j) => path[index + j] === token)) {
                    const result = search(
                        index + sequence.length,
                        [...main, 'ABC'[i]],
                        functions
                    );
                    if (result) return result;
                }
            }
            if (functions.length === 3) return null;
            for (let length = 2; index + length <= path.length; length += 2) {
                const sequence = path.slice(index, index + length);
                if (sequence.join(',').length > 20) break;
                const result = search(
                    index + length,
                    [...main, 'ABC'[functions.length]],
                    [...functions, sequence]
                );
                if (result) return result;
            }
            return null;
        }

        return search(0, [], []);
    }

    function part2(input) {
        const result = compress(route(camera(input)));
        if (!result) throw new Error('Could not compress scaffold route.');
        while (result.functions.length < 3)
            result.functions.push(result.functions[0]);
        const commands = [result.main, ...result.functions]
            .map(tokens => tokens.join(','))
            .concat('n')
            .join('\n');
        const computer = new Aoc2019Intcode(input);
        computer.memory[0] = 2;
        return computer.command(commands).at(-1);
    }

    registerSolver(2019, 17, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 17, 2, function(input) {
        return part2(input);
    });
})();

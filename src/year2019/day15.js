(() => {
    function explore(input) {
        const directions = [
            [1, 0, -1],
            [2, 0, 1],
            [3, -1, 0],
            [4, 1, 0]
        ];
        const queue = [
            { x: 0, y: 0, distance: 0, computer: new Aoc2019Intcode(input) }
        ];
        const map = new Map([['0,0', 1]]);
        let oxygen;
        for (let i = 0; i < queue.length; i++) {
            const current = queue[i];
            for (const [command, dx, dy] of directions) {
                const x = current.x + dx,
                    y = current.y + dy,
                    key = `${x},${y}`;
                if (map.has(key)) continue;
                const computer = current.computer.clone();
                computer.input.push(command);
                const tile = computer.run();
                map.set(key, tile);
                if (tile !== 0) {
                    const next = {
                        x,
                        y,
                        distance: current.distance + 1,
                        computer
                    };
                    queue.push(next);
                    if (tile === 2) oxygen = next;
                }
            }
        }
        return { map, oxygen };
    }

    const part1 = input => explore(input).oxygen.distance;

    function part2(input) {
        const { map, oxygen } = explore(input);
        const queue = [[oxygen.x, oxygen.y, 0]],
            seen = new Set([`${oxygen.x},${oxygen.y}`]);
        for (let i = 0; i < queue.length; i++) {
            const [x, y, d] = queue[i];
            for (const [dx, dy] of [
                [1, 0],
                [-1, 0],
                [0, 1],
                [0, -1]
            ]) {
                const key = `${x + dx},${y + dy}`;
                if (map.get(key) > 0 && !seen.has(key)) {
                    seen.add(key);
                    queue.push([x + dx, y + dy, d + 1]);
                }
            }
        }
        return queue.at(-1)[2];
    }

    registerSolver(2019, 15, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 15, 2, function(input) {
        return part2(input);
    });
})();

(() => {
    function simulate(input, firstCrash) {
        const tracks = input
            .trimEnd()
            .split(/\r?\n/)
            .map(line => [...line]);
        const carts = [],
            occupied = new Map();
        const directions = [
            [0, -1],
            [1, 0],
            [0, 1],
            [-1, 0]
        ];
        const key = (x, y) => `${x},${y}`;
        tracks.forEach((row, y) =>
            row.forEach((cell, x) => {
                const direction = '^>v<'.indexOf(cell);
                if (direction < 0) return;
                const cart = { x, y, direction, turn: 0, alive: true };
                carts.push(cart);
                occupied.set(key(x, y), cart);
                row[x] = direction % 2 ? '-' : '|';
            })
        );
        while (occupied.size > 1) {
            carts.sort((a, b) => a.y - b.y || a.x - b.x);
            for (const cart of carts) {
                if (!cart.alive) continue;
                occupied.delete(key(cart.x, cart.y));
                const [dx, dy] = directions[cart.direction];
                cart.x += dx;
                cart.y += dy;
                const position = key(cart.x, cart.y);
                if (occupied.has(position)) {
                    if (firstCrash) return position;
                    occupied.get(position).alive = false;
                    cart.alive = false;
                    occupied.delete(position);
                    continue;
                }
                occupied.set(position, cart);
                const track = tracks[cart.y][cart.x];
                if (track === '+') {
                    cart.direction = (cart.direction + cart.turn + 3) % 4;
                    cart.turn = (cart.turn + 1) % 3;
                } else if (track === '/') cart.direction ^= 1;
                else if (track === '\\') cart.direction = 3 - cart.direction;
            }
        }
        return occupied.keys().next().value;
    }

    registerSolver(2018, 13, 1, function(input) {
        return simulate(input, true);
    });

    registerSolver(2018, 13, 2, function(input) {
        return simulate(input, false);
    });
})();

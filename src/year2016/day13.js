(() => {
    function search(input, target, limit) {
        const favorite = Number(input.trim());

        function open(x, y) {
            if (x < 0 || y < 0) return false;
            const number = x * x + 3 * x + 2 * x * y + y + y * y + favorite;
            return (
                [...number.toString(2)].filter(bit => bit === '1').length %
                    2 ===
                0
            );
        }

        const queue = [[1, 1, 0]];
        const seen = new Set(['1,1']);
        for (let head = 0; head < queue.length; head++) {
            const [x, y, distance] = queue[head];
            if (target && x === target[0] && y === target[1]) return distance;
            if (distance === limit) continue;
            for (const [dx, dy] of [
                [1, 0],
                [-1, 0],
                [0, 1],
                [0, -1]
            ]) {
                const nx = x + dx,
                    ny = y + dy,
                    key = `${nx},${ny}`;
                if (!open(nx, ny) || seen.has(key)) continue;
                seen.add(key);
                queue.push([nx, ny, distance + 1]);
            }
        }
        if (target) throw new Error('Target not reachable.');
        return seen.size;
    }

    registerSolver(2016, 13, 1, function(input) {
        return search(input, [31, 39], Infinity);
    });

    registerSolver(2016, 13, 2, function(input) {
        return search(input, null, 50);
    });
})();

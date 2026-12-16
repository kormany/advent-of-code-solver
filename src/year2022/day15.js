(() => {
    function sensors(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => {
                const [x, y, bx, by] = line.match(/-?\d+/g).map(Number);
                return { x, y, bx, by, r: Math.abs(x - bx) + Math.abs(y - by) };
            });
    }

    function intervals(list, row) {
        const ranges = [];
        for (const { x, y, r } of list) {
            const width = r - Math.abs(y - row);
            if (width >= 0) ranges.push([x - width, x + width]);
        }
        ranges.sort((a, b) => a[0] - b[0]);
        const merged = [];
        for (const range of ranges) {
            const last = merged.at(-1);
            if (last && range[0] <= last[1] + 1)
                last[1] = Math.max(last[1], range[1]);
            else merged.push(range);
        }
        return merged;
    }

    function excluded(input) {
        const list = sensors(input),
            row = 2000000,
            ranges = intervals(list, row);
        const beacons = new Set(list.filter(s => s.by === row).map(s => s.bx));
        return (
            ranges.reduce((n, [a, b]) => n + b - a + 1, 0) -
            [...beacons].filter(x => ranges.some(([a, b]) => a <= x && x <= b))
                .length
        );
    }

    function distress(input) {
        const list = sensors(input),
            limit = 4000000;
        const plus = [],
            minus = [];
        for (const { x, y, r } of list) {
            plus.push(x + y + r + 1, x + y - r - 1);
            minus.push(x - y + r + 1, x - y - r - 1);
        }
        const candidates = [
            [0, 0],
            [0, limit],
            [limit, 0],
            [limit, limit]
        ];
        for (const a of plus) {
            for (const b of minus) candidates.push([(a + b) / 2, (a - b) / 2]);
            candidates.push(
                [0, a],
                [limit, a - limit],
                [a, 0],
                [a - limit, limit]
            );
        }
        for (const b of minus)
            candidates.push(
                [0, -b],
                [limit, limit - b],
                [b, 0],
                [b + limit, limit]
            );
        for (const [x, y] of candidates) {
            if (
                !Number.isInteger(x) ||
                !Number.isInteger(y) ||
                x < 0 ||
                y < 0 ||
                x > limit ||
                y > limit
            )
                continue;
            if (list.every(s => Math.abs(x - s.x) + Math.abs(y - s.y) > s.r))
                return x * 4000000 + y;
        }
        throw new Error('No distress beacon found.');
    }

    registerSolver(2022, 15, 1, function(input) {
        return excluded(input);
    });

    registerSolver(2022, 15, 2, function(input) {
        return distress(input);
    });
})();

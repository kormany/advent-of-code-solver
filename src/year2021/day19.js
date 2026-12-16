(() => {
    function solve(input, part) {
        const scanners = input
            .trim()
            .split(/\r?\n\s*\r?\n/)
            .map(block =>
                block
                    .split(/\r?\n/)
                    .slice(1)
                    .map(line => line.split(',').map(Number))
            );
        const rotations = [];
        for (const axes of [
            [0, 1, 2],
            [0, 2, 1],
            [1, 0, 2],
            [1, 2, 0],
            [2, 0, 1],
            [2, 1, 0]
        ]) {
            const parity =
                [
                    axes[0] > axes[1],
                    axes[0] > axes[2],
                    axes[1] > axes[2]
                ].filter(Boolean).length % 2
                    ? -1
                    : 1;
            for (const x of [-1, 1])
                for (const y of [-1, 1])
                    for (const z of [-1, 1])
                        if (x * y * z === parity)
                            rotations.push(p => [
                                p[axes[0]] * x,
                                p[axes[1]] * y,
                                p[axes[2]] * z
                            ]);
        }
        const beacons = new Set(scanners[0].map(p => p.join(','))),
            positions = [[0, 0, 0]],
            resolved = [scanners[0]],
            pending = scanners.slice(1);

        function align(reference, scanner) {
            for (const rotate of rotations) {
                const points = scanner.map(rotate),
                    offsets = new Map();
                for (const a of reference)
                    for (const b of points) {
                        const offset = a.map((n, i) => n - b[i]),
                            key = offset.join(',');
                        const count = (offsets.get(key) || 0) + 1;
                        offsets.set(key, count);
                        if (count >= 12)
                            return {
                                offset,
                                points: points.map(p =>
                                    p.map((n, i) => n + offset[i])
                                )
                            };
                    }
            }
        }

        for (let i = 0; i < resolved.length && pending.length; i++)
            for (let j = pending.length - 1; j >= 0; j--) {
                const result = align(resolved[i], pending[j]);
                if (!result) continue;
                pending.splice(j, 1);
                positions.push(result.offset);
                resolved.push(result.points);
                for (const p of result.points) beacons.add(p.join(','));
            }
        if (pending.length) throw new Error('Unable to align all scanners.');
        if (part === 1) return beacons.size;
        let best = 0;
        for (const a of positions)
            for (const b of positions)
                best = Math.max(
                    best,
                    a.reduce((sum, n, i) => sum + Math.abs(n - b[i]), 0)
                );
        return best;
    }

    registerSolver(2021, 19, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 19, 2, function(input) {
        return solve(input, 2);
    });
})();

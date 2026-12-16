(() => {
    function garden(input) {
        const grid = input.trim().split(/\r?\n/),
            height = grid.length,
            width = grid[0].length;
        const sy = grid.findIndex(row => row.includes('S')),
            sx = grid[sy].indexOf('S');
        return { grid, height, width, sx, sy };
    }

    function mod(a, b) {
        return ((a % b) + b) % b;
    }

    function counts(input, limit, infinite) {
        const { grid, height, width, sx, sy } = garden(input);
        const stride = 2 * limit + 3,
            offset = limit + 1;
        const seen = new Uint8Array(stride * stride);
        const start = offset * stride + offset;
        let frontier = [start];
        seen[start] = 1;
        const totals = [1],
            parity = [1, 0];
        for (let step = 1; step <= limit; step++) {
            const next = [];
            for (const index of frontier)
                for (const delta of [1, -1, stride, -stride]) {
                    const key = index + delta;
                    if (seen[key]) continue;
                    const x = (key % stride) - offset + sx,
                        y = Math.floor(key / stride) - offset + sy;
                    const ch = infinite
                        ? grid[mod(y, height)][mod(x, width)]
                        : grid[y]?.[x];
                    if (!ch || ch === '#') continue;
                    seen[key] = 1;
                    next.push(key);
                }
            frontier = next;
            parity[step % 2] += next.length;
            totals.push(parity[step % 2]);
        }
        if (totals[1] === 0) return totals.map((_, i) => Number(i === 0));
        return totals;
    }

    registerSolver(2023, 21, 1, function(input) {
        return counts(input, 64, false)[64];
    });

    registerSolver(2023, 21, 2, function(input) {
        const target = 26501365;
        const { width, height } = garden(input);
        if (width !== height || width % 2 === 0)
            throw new Error('Expected an odd square garden.');
        const period = width,
            remainder = target % period,
            k = Math.floor(target / period);
        const maxSamples = 8,
            values = counts(input, remainder + period * maxSamples, true);
        const samples = Array.from({ length: maxSamples + 1 }, (_, i) =>
            BigInt(values[remainder + i * period])
        );
        if (k <= maxSamples) return String(samples[k]);
        for (let i = 4; i < samples.length; i++) {
            const second = j =>
                samples[j] - 2n * samples[j - 1] + samples[j - 2];
            if (
                second(i) === second(i - 1) &&
                second(i) === second(i - 2) &&
                samples
                    .slice(i + 1)
                    .every((_, j) => second(i + 1 + j) === second(i))
            ) {
                const n = BigInt(k - i),
                    difference = samples[i] - samples[i - 1];
                return String(
                    samples[i] +
                        n * difference +
                        (second(i) * n * (n + 1n)) / 2n
                );
            }
        }
        throw new Error('Garden growth has not stabilized.');
    });
})();

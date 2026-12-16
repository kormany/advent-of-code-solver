(() => {
    function orientations(shape) {
        const result = new Map();
        for (let reflection = 0; reflection < 2; reflection++) {
            let cells = shape.map(([x, y]) => [reflection ? -x : x, y]);
            for (let rotation = 0; rotation < 4; rotation++) {
                const minX = Math.min(...cells.map(p => p[0]));
                const minY = Math.min(...cells.map(p => p[1]));
                const normalized = cells
                    .map(([x, y]) => [x - minX, y - minY])
                    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
                result.set(JSON.stringify(normalized), normalized);
                cells = cells.map(([x, y]) => [-y, x]);
            }
        }
        return [...result.values()];
    }

    function fits(width, height, counts, shapes) {
        const area = counts.reduce(
            (sum, count, i) => sum + count * shapes[i].length,
            0
        );
        if (area > width * height) return false;
        if (
            shapes.every(shape => shape.every(([x, y]) => x < 3 && y < 3)) &&
            Math.floor(width / 3) * Math.floor(height / 3) >=
                counts.reduce((a, b) => a + b, 0)
        )
            return true;
        const placements = shapes.map(shape => {
            const masks = new Set();
            for (const cells of orientations(shape)) {
                const w = Math.max(...cells.map(p => p[0])) + 1;
                const h = Math.max(...cells.map(p => p[1])) + 1;
                for (let y = 0; y <= height - h; y++) {
                    for (let x = 0; x <= width - w; x++) {
                        let mask = 0n;
                        for (const [dx, dy] of cells)
                            mask |= 1n << BigInt((y + dy) * width + x + dx);
                        masks.add(mask);
                    }
                }
            }
            return [...masks];
        });
        const types = counts
            .map((_, i) => i)
            .filter(i => counts[i] > 0)
            .sort((a, b) => placements[a].length - placements[b].length);

        function search(typeIndex, remaining, start, occupied) {
            if (typeIndex === types.length) return true;
            const type = types[typeIndex];
            if (!remaining)
                return search(
                    typeIndex + 1,
                    counts[types[typeIndex + 1]] ?? 0,
                    0,
                    occupied
                );
            for (let i = start; i <= placements[type].length - remaining; i++) {
                const mask = placements[type][i];
                if (
                    !(mask & occupied) &&
                    search(typeIndex, remaining - 1, i + 1, occupied | mask)
                )
                    return true;
            }
            return false;
        }

        return search(0, counts[types[0]] ?? 0, 0, 0n);
    }

    registerSolver(2025, 12, 1, function(input) {
        const shapes = [];
        const regions = [];
        let current = null;
        let y = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            if (/^\d+:$/.test(line)) {
                current = [];
                shapes[Number(line.slice(0, -1))] = current;
                y = 0;
            } else if (/^[.#]+$/.test(line)) {
                for (let x = 0; x < line.length; x++)
                    if (line[x] === '#') current.push([x, y]);
                y++;
            } else if (/^\d+x\d+:/.test(line)) {
                const [dimensions, quantities] = line.split(':');
                regions.push([
                    ...dimensions.split('x').map(Number),
                    quantities.trim().split(/\s+/).map(Number)
                ]);
            }
        }
        return regions.filter(([w, h, counts]) => fits(w, h, counts, shapes))
            .length;
    });
})();

(() => {
    function parse(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => line.split(',').map(Number));
    }

    function area(a, b) {
        return (Math.abs(a[0] - b[0]) + 1) * (Math.abs(a[1] - b[1]) + 1);
    }

    function compress(values) {
        const unique = [...new Set(values)].sort((a, b) => a - b);
        const coordinates = [];
        for (const value of unique) {
            if (coordinates.length && value - coordinates.at(-1) > 1) {
                coordinates.push(coordinates.at(-1) + 1);
            }
            coordinates.push(value);
        }
        return coordinates;
    }

    function createOutsideQuery(points) {
        const xs = compress(points.map(p => p[0]));
        const ys = compress(points.map(p => p[1]));
        const xIndex = new Map(xs.map((x, i) => [x, i]));
        const yIndex = new Map(ys.map((y, i) => [y, i]));
        const edges = points.map((a, i) => [
            a,
            points[(i + 1) % points.length]
        ]);
        const stride = xs.length + 1;
        const prefix = new Uint32Array(stride * (ys.length + 1));

        for (let row = 0; row < ys.length; row++) {
            const y = ys[row];
            const crossings = new Uint8Array(xs.length);
            const boundary = new Uint8Array(xs.length);
            for (const [[a, b], [c, d]] of edges) {
                if (a === c) {
                    const column = xIndex.get(a);
                    if (Math.min(b, d) <= y && y <= Math.max(b, d))
                        boundary[column] = 1;
                    if (b > y !== d > y) crossings[column] ^= 1;
                } else if (b === y && d === y) {
                    boundary.fill(
                        1,
                        xIndex.get(Math.min(a, c)),
                        xIndex.get(Math.max(a, c)) + 1
                    );
                }
            }
            let inside = false;
            let rowTotal = 0;
            for (let column = 0; column < xs.length; column++) {
                if (crossings[column]) inside = !inside;
                if (!inside && !boundary[column]) rowTotal++;
                const index = (row + 1) * stride + column + 1;
                prefix[index] = prefix[index - stride] + rowTotal;
            }
        }
        return function outside(a, b) {
            const left = xIndex.get(Math.min(a[0], b[0]));
            const right = xIndex.get(Math.max(a[0], b[0])) + 1;
            const top = yIndex.get(Math.min(a[1], b[1]));
            const bottom = yIndex.get(Math.max(a[1], b[1])) + 1;
            return (
                prefix[bottom * stride + right] -
                prefix[top * stride + right] -
                prefix[bottom * stride + left] +
                prefix[top * stride + left]
            );
        };
    }

    function solve(input, restricted) {
        const points = parse(input);
        const outside = restricted ? createOutsideQuery(points) : () => 0;
        let best = 0;
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const candidate = area(points[i], points[j]);
                if (candidate > best && outside(points[i], points[j]) === 0)
                    best = candidate;
            }
        }
        return best;
    }

    registerSolver(2025, 9, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2025, 9, 2, function(input) {
        return solve(input, true);
    });
})();

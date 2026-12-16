(() => {
    function hailstones(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => {
                const numbers = line.match(/-?\d+/g).map(BigInt);
                return { p: numbers.slice(0, 3), v: numbers.slice(3) };
            });
    }

    function cross(a, b) {
        return [
            a[1] * b[2] - a[2] * b[1],
            a[2] * b[0] - a[0] * b[2],
            a[0] * b[1] - a[1] * b[0]
        ];
    }

    function subtract(a, b) {
        return a.map((v, i) => v - b[i]);
    }

    function gcd(a, b) {
        a = a < 0n ? -a : a;
        b = b < 0n ? -b : b;
        while (b) [a, b] = [b, a % b];
        return a;
    }

    function fraction(n, d = 1n) {
        if (!d) throw new Error('Zero denominator.');
        const g = gcd(n, d);
        return d < 0n ? [-n / g, -d / g] : [n / g, d / g];
    }

    function minus(a, b) {
        return fraction(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
    }

    function multiply(a, b) {
        return fraction(a[0] * b[0], a[1] * b[1]);
    }

    function divide(a, b) {
        return fraction(a[0] * b[1], a[1] * b[0]);
    }

    function equations(a, b) {
        const [x, y, z] = subtract(b.v, a.v),
            [u, v, w] = subtract(b.p, a.p);
        const rhs = subtract(cross(b.p, b.v), cross(a.p, a.v));
        return [
            [0n, z, -y, 0n, -w, v, rhs[0]],
            [-z, 0n, x, w, 0n, -u, rhs[1]],
            [y, -x, 0n, -v, u, 0n, rhs[2]]
        ];
    }

    function solve(rows) {
        const matrix = rows.map(row => row.map(n => fraction(n)));
        let rank = 0;
        for (let col = 0; col < 6; col++) {
            const pivot = matrix.findIndex(
                (row, i) => i >= rank && row[col][0] !== 0n
            );
            if (pivot < 0) return null;
            [matrix[rank], matrix[pivot]] = [matrix[pivot], matrix[rank]];
            const scale = matrix[rank][col];
            matrix[rank] = matrix[rank].map(n => divide(n, scale));
            for (let i = 0; i < matrix.length; i++)
                if (i !== rank && matrix[i][col][0]) {
                    const factor = matrix[i][col];
                    matrix[i] = matrix[i].map((n, j) =>
                        minus(n, multiply(factor, matrix[rank][j]))
                    );
                }
            rank++;
        }
        return matrix.slice(0, 6).map(row => row[6]);
    }

    registerSolver(2023, 24, 1, function(input) {
        const stones = hailstones(input);
        const minimum = 200000000000000n,
            maximum = 400000000000000n;
        let total = 0;
        for (let i = 0; i < stones.length; i++)
            for (let j = 0; j < i; j++) {
                const a = stones[i],
                    b = stones[j];
                let det = a.v[0] * b.v[1] - a.v[1] * b.v[0];
                if (!det) continue;
                const [dx, dy] = subtract(b.p, a.p);
                let t = dx * b.v[1] - dy * b.v[0],
                    u = dx * a.v[1] - dy * a.v[0];
                if (det < 0n) {
                    det = -det;
                    t = -t;
                    u = -u;
                }
                if (t < 0n || u < 0n) continue;
                const x = a.p[0] * det + a.v[0] * t,
                    y = a.p[1] * det + a.v[1] * t;
                if (
                    x >= minimum * det &&
                    x <= maximum * det &&
                    y >= minimum * det &&
                    y <= maximum * det
                )
                    total++;
            }
        return total;
    });

    registerSolver(2023, 24, 2, function(input) {
        const stones = hailstones(input);
        const rows = stones
            .slice(1, Math.min(stones.length, 12))
            .flatMap(stone => equations(stones[0], stone));
        const solution = solve(rows);
        if (!solution) throw new Error('Degenerate hailstone equations.');
        const [x, y, z, vx, vy, vz] = solution;
        if (solution.some(f => f[1] !== 1n))
            throw new Error('Nonintegral rock trajectory.');
        const position = [x[0], y[0], z[0]],
            velocity = [vx[0], vy[0], vz[0]];
        for (const stone of stones) {
            const dp = subtract(stone.p, position),
                dv = subtract(velocity, stone.v);
            const axis = dv.findIndex(n => n !== 0n);
            if (axis < 0) {
                if (dp.some(Boolean)) throw new Error('Invalid trajectory.');
                continue;
            }
            const [n, d] = fraction(dp[axis], dv[axis]);
            if (n < 0n || dp.some((value, i) => value * d !== dv[i] * n))
                throw new Error('Invalid trajectory.');
        }
        return String(position.reduce((a, b) => a + b, 0n));
    });
})();

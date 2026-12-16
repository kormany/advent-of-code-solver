(() => {
    function intersect(a, b) {
        const result = [];
        for (let i = 0; i < 6; i += 2) {
            const lo = Math.max(a[i], b[i]),
                hi = Math.min(a[i + 1], b[i + 1]);
            if (lo > hi) return null;
            result.push(lo, hi);
        }
        return result;
    }

    function solve(input, part) {
        const terms = [];
        for (const line of input.trim().split(/\r?\n/)) {
            let cube = line.match(/-?\d+/g).map(Number);
            if (part === 1) cube = intersect(cube, [-50, 50, -50, 50, -50, 50]);
            if (!cube) continue;
            const additions = [];
            for (const [old, sign] of terms) {
                const overlap = intersect(old, cube);
                if (overlap) additions.push([overlap, -sign]);
            }
            if (line.startsWith('on')) additions.push([cube, 1n]);
            for (const term of additions) terms.push(term);
        }
        let total = 0n;
        for (const [c, sign] of terms)
            total +=
                sign *
                BigInt(c[1] - c[0] + 1) *
                BigInt(c[3] - c[2] + 1) *
                BigInt(c[5] - c[4] + 1);
        return total.toString();
    }

    registerSolver(2021, 22, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 22, 2, function(input) {
        return solve(input, 2);
    });
})();

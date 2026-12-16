(() => {
    function parse(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => {
                const n = line.match(/-?\d+/g).map(Number);
                return { p: n.slice(0, 3), v: n.slice(3, 6), a: n.slice(6, 9) };
            });
    }

    registerSolver(2017, 20, 1, function(input) {
        const particles = parse(input);

        function coefficients({ p, v, a }) {
            const result = [0, 0, 0];
            for (let i = 0; i < 3; i++) {
                const sign = Math.sign(a[i] || v[i] || p[i]);
                result[0] += sign * a[i];
                result[1] += sign * (2 * v[i] + a[i]);
                result[2] += sign * 2 * p[i];
            }
            return result;
        }

        return particles
            .map((p, i) => ({ i, c: coefficients(p) }))
            .sort(
                (a, b) => a.c[0] - b.c[0] || a.c[1] - b.c[1] || a.c[2] - b.c[2]
            )[0].i;
    });

    function axisTimes(p, v, a) {
        const A = a,
            B = 2 * v + a,
            C = 2 * p;
        if (A === 0 && B === 0) return C === 0 ? null : [];
        let roots;
        if (A === 0) roots = [-C / B];
        else {
            const discriminant = B * B - 4 * A * C;
            if (discriminant < 0) return [];
            roots = [
                (-B + Math.sqrt(discriminant)) / (2 * A),
                (-B - Math.sqrt(discriminant)) / (2 * A)
            ];
        }
        return roots.filter(t => Number.isInteger(t) && t >= 1);
    }

    registerSolver(2017, 20, 2, function(input) {
        const particles = parse(input),
            events = new Map();
        for (let i = 0; i < particles.length; i++)
            for (let j = i + 1; j < particles.length; j++) {
                const a = particles[i],
                    b = particles[j];
                let times = null;
                for (let axis = 0; axis < 3; axis++) {
                    const roots = axisTimes(
                        a.p[axis] - b.p[axis],
                        a.v[axis] - b.v[axis],
                        a.a[axis] - b.a[axis]
                    );
                    if (roots !== null)
                        times =
                            times === null
                                ? roots
                                : times.filter(t => roots.includes(t));
                }
                for (const t of times ?? [1]) {
                    if (!events.has(t)) events.set(t, []);
                    events.get(t).push([i, j]);
                }
            }
        const alive = new Set(particles.map((_, i) => i));
        for (const t of [...events.keys()].sort((a, b) => a - b)) {
            const removed = new Set();
            for (const [i, j] of events.get(t))
                if (alive.has(i) && alive.has(j)) {
                    removed.add(i);
                    removed.add(j);
                }
            for (const i of removed) alive.delete(i);
        }
        return alive.size;
    });
})();

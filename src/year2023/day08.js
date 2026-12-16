(() => {
    function parse(input) {
        const [instructions, definitions] = input.trim().split(/\r?\n\s*\r?\n/);
        const nodes = new Map();
        for (const line of definitions.split(/\r?\n/)) {
            const [name, left, right] = line.match(/\w+/g);
            nodes.set(name, [left, right]);
        }
        return { instructions, nodes };
    }

    function gcd(a, b) {
        return b === 0n ? a : gcd(b, a % b);
    }

    function mod(a, b) {
        return ((a % b) + b) % b;
    }

    function inverse(a, b) {
        let x = 1n,
            y = 0n;
        while (b) {
            const q = a / b;
            [a, b] = [b, a % b];
            [x, y] = [y, x - q * y];
        }
        return x;
    }

    function cycle(start, instructions, nodes) {
        const seen = new Map(),
            hits = [];
        let node = start,
            steps = 0;
        while (true) {
            const key = `${node},${steps % instructions.length}`;
            if (seen.has(key)) {
                const begin = seen.get(key),
                    period = steps - begin;
                return {
                    begin,
                    period,
                    hits,
                    residues: [
                        ...new Set(
                            hits.filter(t => t >= begin).map(t => t % period)
                        )
                    ]
                };
            }
            seen.set(key, steps);
            if (node.endsWith('Z')) hits.push(steps);
            node =
                nodes.get(node)[
                    Number(instructions[steps % instructions.length] === 'R')
                ];
            steps++;
        }
    }

    registerSolver(2023, 8, 1, function(input) {
        const { instructions, nodes } = parse(input);
        let node = 'AAA',
            steps = 0;
        while (node !== 'ZZZ') {
            node =
                nodes.get(node)[
                    Number(instructions[steps % instructions.length] === 'R')
                ];
            steps++;
        }
        return steps;
    });

    registerSolver(2023, 8, 2, function(input) {
        const { instructions, nodes } = parse(input);
        const paths = [...nodes.keys()]
            .filter(n => n.endsWith('A'))
            .map(n => cycle(n, instructions, nodes));
        const threshold = Math.max(...paths.map(p => p.begin));
        for (let t = 0; t < threshold; t++) {
            if (
                paths.every(p =>
                    t < p.begin
                        ? p.hits.includes(t)
                        : p.residues.includes(t % p.period)
                )
            )
                return t;
        }
        let solutions = [0n],
            modulus = 1n;
        for (const path of paths) {
            const period = BigInt(path.period),
                common = gcd(modulus, period);
            const nextModulus = (modulus / common) * period;
            const next = new Set();
            for (const a of solutions)
                for (const r of path.residues) {
                    const b = BigInt(r);
                    if ((b - a) % common) continue;
                    const factor = mod(
                        ((b - a) / common) *
                            inverse(modulus / common, period / common),
                        period / common
                    );
                    next.add(mod(a + modulus * factor, nextModulus));
                }
            solutions = [...next];
            modulus = nextModulus;
        }
        if (!solutions.length) throw new Error('No simultaneous target state.');
        const minimum = BigInt(threshold);
        return String(
            solutions
                .map(t =>
                    t >= minimum
                        ? t
                        : t + ((minimum - t + modulus - 1n) / modulus) * modulus
                )
                .reduce((a, b) => (a < b ? a : b))
        );
    });
})();

registerSolver(2016, 25, 1, function(input) {
    const code = input
        .trim()
        .split(/\r?\n/)
        .map(line => line.split(' '));

    function valid(initial) {
        const r = { a: initial, b: 0, c: 0, d: 0 };
        const value = x => (Object.hasOwn(r, x) ? r[x] : Number(x));
        const seen = new Map();
        let ip = 0,
            expected = 0,
            outputs = 0;
        for (
            let steps = 0;
            steps < 2000000 && ip >= 0 && ip < code.length;
            steps++
        ) {
            const key = [ip, r.a, r.b, r.c, r.d, expected].join(',');
            if (seen.has(key)) return outputs > seen.get(key);
            seen.set(key, outputs);
            const [op, x, y] = code[ip];
            if (op === 'cpy') r[y] = value(x);
            else if (op === 'inc') r[x]++;
            else if (op === 'dec') r[x]--;
            else if (op === 'jnz' && value(x) !== 0) {
                ip += value(y);
                continue;
            } else if (op === 'out') {
                if (value(x) !== expected) return false;
                expected = 1 - expected;
                outputs++;
            }
            ip++;
        }
        return false;
    }

    for (let a = 1; ; a++) if (valid(a)) return a;
});

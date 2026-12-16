(() => {
    function parse(input) {
        const [valuesText, gatesText] = input.trim().split(/\r?\n\r?\n/);
        const values = new Map(
            valuesText.split(/\r?\n/).map(line => {
                const [key, value] = line.split(': ');
                return [key, Number(value)];
            })
        );
        const gates = gatesText.split(/\r?\n/).map(line => {
            const [a, op, b, , out] = line.split(' ');
            return { a, op, b, out };
        });
        return { values, gates };
    }

    function solve(input, part) {
        const { values, gates } = parse(input);
        if (part === 1) {
            const byOutput = new Map(gates.map(g => [g.out, g]));

            function value(wire) {
                if (values.has(wire)) return values.get(wire);
                const { a, op, b } = byOutput.get(wire),
                    x = value(a),
                    y = value(b);
                const result =
                    op === 'AND' ? x & y : op === 'OR' ? x | y : x ^ y;
                values.set(wire, result);
                return result;
            }

            let result = 0n;
            for (const { out } of gates)
                if (out.startsWith('z'))
                    result |=
                        BigInt(value(out)) << BigInt(Number(out.slice(1)));
            return result.toString();
        }
        const wrong = new Set(),
            last = gates
                .map(g => g.out)
                .filter(w => w.startsWith('z'))
                .sort()
                .at(-1);
        const primary = g => /^[xy]\d+$/.test(g.a) && /^[xy]\d+$/.test(g.b);
        const first = g =>
            [g.a, g.b].includes('x00') && [g.a, g.b].includes('y00');
        const uses = wire => gates.filter(g => g.a === wire || g.b === wire);
        for (const gate of gates) {
            const { op, out } = gate;
            if (out.startsWith('z') && out !== last && op !== 'XOR')
                wrong.add(out);
            if (op === 'XOR' && !primary(gate) && !out.startsWith('z'))
                wrong.add(out);
            if (
                op === 'AND' &&
                !first(gate) &&
                uses(out).some(g => g.op !== 'OR')
            )
                wrong.add(out);
            if (
                op === 'XOR' &&
                primary(gate) &&
                !first(gate) &&
                !uses(out).some(g => g.op === 'XOR')
            )
                wrong.add(out);
        }
        if (wrong.size !== 8)
            throw new Error(
                'Circuit diagnostics did not identify ' +
                'exactly eight swapped wires.'
            );
        return [...wrong].sort().join(',');
    }

    registerSolver(2024, 24, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 24, 2, function(input) {
        return solve(input, 2);
    });
})();

(() => {
    function evaluate(input, override) {
        const wires = new Map();
        for (const line of input.trim().split(/\r?\n/)) {
            const [expression, wire] = line.split(' -> ');
            wires.set(wire, expression.split(' '));
        }
        const cache = new Map();
        if (override !== undefined) cache.set('b', override);

        function value(wire) {
            if (/^\d+$/.test(wire)) return Number(wire);
            if (cache.has(wire)) return cache.get(wire);
            const tokens = wires.get(wire);
            let result;
            if (tokens.length === 1) result = value(tokens[0]);
            else if (tokens.length === 2) result = ~value(tokens[1]);
            else {
                const [left, operation, right] = tokens;
                const a = value(left), b = value(right);
                switch (operation) {
                    case 'AND':
                        result = a & b;
                        break;
                    case 'OR':
                        result = a | b;
                        break;
                    case 'LSHIFT':
                        result = a << b;
                        break;
                    case 'RSHIFT':
                        result = a >>> b;
                        break;
                    default:
                        throw new Error('Unknown operation');
                }
            }
            result &= 65535;
            cache.set(wire, result);
            return result;
        }
        return value('a');
    }

    registerSolver(2015, 7, 1, function(input) {
        return evaluate(input);
    });

    registerSolver(2015, 7, 2, function(input) {
        return evaluate(input, evaluate(input));
    });
})();

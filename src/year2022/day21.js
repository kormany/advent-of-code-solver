(() => {
    function parse(input) {
        return new Map(
            input
                .trim()
                .split(/\r?\n/)
                .map(line => line.split(': '))
        );
    }

    function evaluate(nodes, name, unknown = false) {
        if (unknown && name === 'humn') return null;
        const expression = nodes.get(name);
        if (/^-?\d+$/.test(expression)) return Number(expression);
        const [left, op, right] = expression.split(' '),
            a = evaluate(nodes, left, unknown),
            b = evaluate(nodes, right, unknown);
        if (a === null || b === null) return null;
        return op === '+'
            ? a + b
            : op === '-'
              ? a - b
              : op === '*'
                ? a * b
                : a / b;
    }

    function human(input) {
        const nodes = parse(input),
            [left, , right] = nodes.get('root').split(' ');
        let target = evaluate(nodes, left, true),
            name = right;
        if (target === null) {
            target = evaluate(nodes, right, true);
            name = left;
        }
        while (name !== 'humn') {
            const [a, op, b] = nodes.get(name).split(' '),
                x = evaluate(nodes, a, true),
                y = evaluate(nodes, b, true);
            if (x === null) {
                target =
                    op === '+'
                        ? target - y
                        : op === '-'
                          ? target + y
                          : op === '*'
                            ? target / y
                            : target * y;
                name = a;
            } else {
                target =
                    op === '+'
                        ? target - x
                        : op === '-'
                          ? x - target
                          : op === '*'
                            ? target / x
                            : x / target;
                name = b;
            }
        }
        return target;
    }

    registerSolver(2022, 21, 1, function(input) {
        return evaluate(parse(input), 'root');
    });

    registerSolver(2022, 21, 2, function(input) {
        return human(input);
    });
})();

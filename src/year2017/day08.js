(() => {
    function solve(input) {
        const registers = new Map();
        const get = name => registers.get(name) ?? 0;
        const comparisons = {
            '>': (a, b) => a > b,
            '<': (a, b) => a < b,
            '>=': (a, b) => a >= b,
            '<=': (a, b) => a <= b,
            '==': (a, b) => a === b,
            '!=': (a, b) => a !== b
        };
        let highest = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            const [name, op, amount, , condition, comparison, threshold] =
                line.split(' ');
            if (!registers.has(name)) registers.set(name, 0);
            if (!registers.has(condition)) registers.set(condition, 0);
            if (comparisons[comparison](get(condition), Number(threshold))) {
                const updated =
                    get(name) + Number(amount) * (op === 'inc' ? 1 : -1);
                registers.set(name, updated);
                highest = Math.max(highest, updated);
            }
        }
        return [Math.max(...registers.values()), highest];
    }

    registerSolver(2017, 8, 1, function(input) {
        return solve(input)[0];
    });

    registerSolver(2017, 8, 2, function(input) {
        return solve(input)[1];
    });
})();

(() => {
    function evaluate(line, additionFirst) {
        const tokens = line.match(/\d+|[()+*]/g);
        let index = 0;

        function atom() {
            const token = tokens[index++];
            if (token === '(') {
                const value = expression(0);
                if (tokens[index++] !== ')')
                    throw new Error('Missing closing parenthesis.');
                return value;
            }
            return BigInt(token);
        }

        function precedence(op) {
            return op === '+' ? (additionFirst ? 2 : 1) : op === '*' ? 1 : 0;
        }

        function expression(minimum) {
            let value = atom();
            while (precedence(tokens[index]) > minimum) {
                const op = tokens[index++];
                const right = expression(precedence(op));
                value = op === '+' ? value + right : value * right;
            }
            return value;
        }

        return expression(0);
    }

    function sum(input, additionFirst) {
        return input
            .trim()
            .split(/\r?\n/)
            .reduce((total, line) => total + evaluate(line, additionFirst), 0n)
            .toString();
    }

    registerSolver(2020, 18, 1, function(input) {
        return sum(input, false);
    });

    registerSolver(2020, 18, 2, function(input) {
        return sum(input, true);
    });
})();

(() => {
    function flatten(value, depth = 0) {
        return typeof value === 'number'
            ? [[value, depth]]
            : [
                  ...flatten(value[0], depth + 1),
                  ...flatten(value[1], depth + 1)
              ];
    }

    function add(a, b) {
        const list = [...a, ...b].map(([n, d]) => [n, d + 1]);
        while (true) {
            const i = list.findIndex(
                ([, d], i) => d > 4 && list[i + 1]?.[1] === d
            );
            if (i >= 0) {
                const [left, d] = list[i],
                    right = list[i + 1][0];
                if (i > 0) list[i - 1][0] += left;
                if (i + 2 < list.length) list[i + 2][0] += right;
                list.splice(i, 2, [0, d - 1]);
                continue;
            }
            const j = list.findIndex(([n]) => n >= 10);
            if (j < 0) return list;
            const [n, d] = list[j];
            list.splice(
                j,
                1,
                [Math.floor(n / 2), d + 1],
                [Math.ceil(n / 2), d + 1]
            );
        }
    }

    function magnitude(value) {
        const list = value.map(pair => pair.slice());
        while (list.length > 1) {
            const depth = Math.max(...list.map(pair => pair[1]));
            const i = list.findIndex(pair => pair[1] === depth);
            list.splice(i, 2, [3 * list[i][0] + 2 * list[i + 1][0], depth - 1]);
        }
        return list[0][0];
    }

    function solve(input, part) {
        const numbers = input
            .trim()
            .split(/\r?\n/)
            .map(line => flatten(JSON.parse(line)));
        if (part === 1) return magnitude(numbers.reduce(add));
        let best = 0;
        for (let i = 0; i < numbers.length; i++)
            for (let j = 0; j < numbers.length; j++)
                if (i !== j)
                    best = Math.max(
                        best,
                        magnitude(add(numbers[i], numbers[j]))
                    );
        return best;
    }

    registerSolver(2021, 18, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 18, 2, function(input) {
        return solve(input, 2);
    });
})();

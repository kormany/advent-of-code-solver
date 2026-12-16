(() => {
    function parse(input) {
        const nodes = new Map();
        const children = new Set();
        for (const line of input.trim().split(/\r?\n/)) {
            const [, name, weight, list] = line.match(
                /^(\w+) \((\d+)\)(?: -> (.*))?$/
            );
            const names = list ? list.split(', ') : [];
            nodes.set(name, { weight: Number(weight), children: names });
            names.forEach(name => children.add(name));
        }
        return {
            nodes,
            root: [...nodes.keys()].find(name => !children.has(name))
        };
    }

    registerSolver(2017, 7, 1, function(input) {
        return parse(input).root;
    });

    registerSolver(2017, 7, 2, function(input) {
        const { nodes, root } = parse(input);
        let correction;

        function total(name) {
            const node = nodes.get(name);
            const weights = node.children.map(total);
            if (correction === undefined && new Set(weights).size > 1) {
                const counts = new Map();
                for (const weight of weights)
                    counts.set(weight, (counts.get(weight) || 0) + 1);
                const expected = [...counts].find(
                    ([, count]) => count > 1
                )?.[0];
                if (expected !== undefined) {
                    const index = weights.findIndex(
                        weight => weight !== expected
                    );
                    correction =
                        nodes.get(node.children[index]).weight +
                        expected -
                        weights[index];
                }
            }
            return (
                node.weight + weights.reduce((sum, weight) => sum + weight, 0)
            );
        }

        total(root);
        return correction;
    });
})();

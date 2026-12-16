(() => {
    function ids(input) {
        return input.trim().split(/\r?\n/);
    }

    registerSolver(2018, 2, 1, function(input) {
        let doubles = 0,
            triples = 0;
        for (const id of ids(input)) {
            const counts = new Map();
            for (const c of id) counts.set(c, (counts.get(c) || 0) + 1);
            const values = [...counts.values()];
            if (values.includes(2)) doubles++;
            if (values.includes(3)) triples++;
        }
        return doubles * triples;
    });

    registerSolver(2018, 2, 2, function(input) {
        const list = ids(input);
        for (let i = 0; i < list.length; i++)
            for (let j = i + 1; j < list.length; j++) {
                if (list[i].length !== list[j].length) continue;
                const common = [...list[i]]
                    .filter((c, k) => c === list[j][k])
                    .join('');
                if (common.length === list[i].length - 1) return common;
            }
        throw new Error('No matching IDs');
    });
})();

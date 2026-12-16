(() => {
    function sizes(input) {
        const path = [];
        const totals = new Map([['/', 0]]);
        const files = new Set();
        for (const line of input.trim().split(/\r?\n/)) {
            if (line === '$ cd /') path.length = 0;
            else if (line === '$ cd ..') path.pop();
            else if (line.startsWith('$ cd ')) path.push(line.slice(5));
            else if (/^\d/.test(line)) {
                const [, size, name] = line.match(/^(\d+) (.+)$/);
                const file = '/' + [...path, name].join('/');
                if (files.has(file)) continue;
                files.add(file);
                for (let i = 0; i <= path.length; i++) {
                    const dir = '/' + path.slice(0, i).join('/');
                    totals.set(dir, (totals.get(dir) || 0) + Number(size));
                }
            }
        }
        return totals;
    }

    registerSolver(2022, 7, 1, function(input) {
        return [...sizes(input).values()]
            .filter(n => n <= 100000)
            .reduce((a, b) => a + b, 0);
    });

    registerSolver(2022, 7, 2, function(input) {
        const totals = sizes(input);
        return Math.min(
            ...[...totals.values()].filter(n => n >= totals.get('/') - 40000000)
        );
    });
})();

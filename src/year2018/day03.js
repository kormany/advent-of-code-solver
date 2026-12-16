(() => {
    function analyze(input) {
        const claims = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.match(/\d+/g).map(Number));
        const fabric = new Map();

        function visit(claim, callback) {
            const [, x, y, width, height] = claim;
            for (let i = x; i < x + width; i++) {
                for (let j = y; j < y + height; j++) callback(`${i},${j}`);
            }
        }

        for (const claim of claims)
            visit(claim, key => fabric.set(key, (fabric.get(key) || 0) + 1));
        return { claims, fabric, visit };
    }

    registerSolver(2018, 3, 1, function(input) {
        return [...analyze(input).fabric.values()].filter(count => count > 1)
            .length;
    });

    registerSolver(2018, 3, 2, function(input) {
        const { claims, fabric, visit } = analyze(input);
        for (const claim of claims) {
            let intact = true;
            visit(claim, key => {
                if (fabric.get(key) !== 1) intact = false;
            });
            if (intact) return claim[0];
        }
    });
})();

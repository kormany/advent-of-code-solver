(() => {
    function bridges(input) {
        const components = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.split('/').map(Number));
        const used = Array(components.length).fill(false);
        let strongest = 0,
            longest = 0,
            longestStrength = 0;

        function visit(port, length, strength) {
            strongest = Math.max(strongest, strength);
            if (
                length > longest ||
                (length === longest && strength > longestStrength)
            ) {
                longest = length;
                longestStrength = strength;
            }
            for (let i = 0; i < components.length; i++) {
                const [a, b] = components[i];
                if (used[i] || (a !== port && b !== port)) continue;
                used[i] = true;
                visit(a === port ? b : a, length + 1, strength + a + b);
                used[i] = false;
            }
        }

        visit(0, 0, 0);
        return { strongest, longestStrength };
    }

    registerSolver(2017, 24, 1, function(input) {
        return bridges(input).strongest;
    });

    registerSolver(2017, 24, 2, function(input) {
        return bridges(input).longestStrength;
    });
})();

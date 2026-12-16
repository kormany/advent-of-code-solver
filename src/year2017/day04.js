(() => {
    function count(input, normalize) {
        return input
            .trim()
            .split(/\r?\n/)
            .filter(line => {
                const words = line.trim().split(/\s+/).map(normalize);
                return new Set(words).size === words.length;
            }).length;
    }

    registerSolver(2017, 4, 1, function(input) {
        return count(input, word => word);
    });

    registerSolver(2017, 4, 2, function(input) {
        return count(input, word => [...word].sort().join(''));
    });
})();

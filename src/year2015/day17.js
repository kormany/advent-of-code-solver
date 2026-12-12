(() => {
    function combinations(input) {
        const containers = input.trim().split(/\s+/).map(Number);
        const counts = [];

        function search(index, remaining, used) {
            if (remaining === 0) {
                counts.push(used);
                return;
            }
            if (remaining < 0 || index === containers.length) return;
            search(index + 1, remaining - containers[index], used + 1);
            search(index + 1, remaining, used);
        }
        search(0, 150, 0);
        return counts;
    }

    registerSolver(2015, 17, 1, function(input) {
        return combinations(input).length;
    });

    registerSolver(2015, 17, 2, function(input) {
        const counts = combinations(input);
        return counts.filter(count => count === Math.min(...counts)).length;
    });
})();

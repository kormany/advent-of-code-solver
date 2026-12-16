(() => {
    function escapeMaze(input, strange) {
        const offsets = input.trim().split(/\s+/).map(Number);
        let index = 0,
            steps = 0;
        while (index >= 0 && index < offsets.length) {
            const jump = offsets[index];
            offsets[index] += strange && jump >= 3 ? -1 : 1;
            index += jump;
            steps++;
        }
        return steps;
    }

    registerSolver(2017, 5, 1, function(input) {
        return escapeMaze(input, false);
    });

    registerSolver(2017, 5, 2, function(input) {
        return escapeMaze(input, true);
    });
})();

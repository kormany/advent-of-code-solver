(() => {
    function navigate(input, useAim) {
        let horizontal = 0,
            depth = 0,
            aim = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            const [command, amount] = line.split(' ');
            const n = Number(amount);
            if (command === 'forward') {
                horizontal += n;
                if (useAim) depth += aim * n;
            } else {
                const change = command === 'down' ? n : -n;
                if (useAim) aim += change;
                else depth += change;
            }
        }
        return horizontal * depth;
    }

    registerSolver(2021, 2, 1, function(input) {
        return navigate(input, false);
    });

    registerSolver(2021, 2, 2, function(input) {
        return navigate(input, true);
    });
})();

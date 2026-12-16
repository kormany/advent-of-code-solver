(() => {
    function sleepRecords(input) {
        const guards = new Map();
        let guard, start;
        for (const line of input.trim().split(/\r?\n/).sort()) {
            const minute = Number(line.slice(15, 17));
            if (line.includes('Guard')) {
                guard = Number(line.match(/#(\d+)/)[1]);
                if (!guards.has(guard)) guards.set(guard, Array(60).fill(0));
            } else if (line.includes('falls asleep')) start = minute;
            else for (let m = start; m < minute; m++) guards.get(guard)[m]++;
        }
        return [...guards];
    }

    function solve(input, total) {
        const score = minutes =>
            total ? minutes.reduce((a, b) => a + b, 0) : Math.max(...minutes);
        const [guard, minutes] = sleepRecords(input).sort(
            (a, b) => score(b[1]) - score(a[1])
        )[0];
        return guard * minutes.indexOf(Math.max(...minutes));
    }

    registerSolver(2018, 4, 1, function(input) {
        return solve(input, true);
    });

    registerSolver(2018, 4, 2, function(input) {
        return solve(input, false);
    });
})();

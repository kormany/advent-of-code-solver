(() => {
    function dependencies(input) {
        const steps = new Map();
        for (const line of input.trim().split(/\r?\n/)) {
            const [, before, after] = line.match(
                /Step (\w) must be finished before step (\w)/
            );
            if (!steps.has(before)) steps.set(before, new Set());
            if (!steps.has(after)) steps.set(after, new Set());
            steps.get(after).add(before);
        }
        return steps;
    }

    function available(steps, completed, running) {
        return [...steps.keys()]
            .filter(
                step =>
                    !completed.has(step) &&
                    !running.has(step) &&
                    [...steps.get(step)].every(dep => completed.has(dep))
            )
            .sort();
    }

    registerSolver(2018, 7, 1, function(input) {
        const steps = dependencies(input),
            completed = new Set();
        while (completed.size < steps.size)
            completed.add(available(steps, completed, new Map())[0]);
        return [...completed].join('');
    });

    registerSolver(2018, 7, 2, function(input) {
        const steps = dependencies(input),
            completed = new Set(),
            running = new Map();
        let time = 0;
        while (completed.size < steps.size) {
            for (const step of available(steps, completed, running)) {
                if (running.size === 5) break;
                running.set(step, time + 60 + step.charCodeAt(0) - 64);
            }
            time = Math.min(...running.values());
            for (const [step, end] of running)
                if (end === time) {
                    running.delete(step);
                    completed.add(step);
                }
        }
        return time;
    });
})();

(() => {
    function grow(input, target) {
        const lines = input.trim().split(/\r?\n/);
        let plants = new Set(
            [...lines[0].split(': ')[1]].flatMap((c, i) =>
                c === '#' ? [i] : []
            )
        );
        const rules = new Set(
            lines
                .slice(1)
                .filter(line => line.endsWith('=> #'))
                .map(line => line.slice(0, 5))
        );
        const seen = new Map();
        for (let generation = 0; generation < target; generation++) {
            if (!plants.size) return 0;
            const ordered = [...plants].sort((a, b) => a - b),
                first = ordered[0];
            const key = ordered.map(x => x - first).join(',');
            if (seen.has(key)) {
                const [oldGeneration, oldFirst] = seen.get(key);
                const period = generation - oldGeneration;
                const cycles = Math.floor((target - generation) / period);
                if (cycles) {
                    plants = new Set(
                        ordered.map(x => x + cycles * (first - oldFirst))
                    );
                    generation += cycles * period;
                    if (generation === target) break;
                }
            } else seen.set(key, [generation, first]);
            const next = new Set();
            for (
                let x = Math.min(...plants) - 2;
                x <= Math.max(...plants) + 2;
                x++
            ) {
                let pattern = '';
                for (let dx = -2; dx <= 2; dx++)
                    pattern += plants.has(x + dx) ? '#' : '.';
                if (rules.has(pattern)) next.add(x);
            }
            plants = next;
        }
        return [...plants].reduce((a, b) => a + b, 0);
    }

    registerSolver(2018, 12, 1, function(input) {
        return grow(input, 20);
    });

    registerSolver(2018, 12, 2, function(input) {
        return grow(input, 50000000000);
    });
})();

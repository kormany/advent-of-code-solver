(() => {
    function parse(line) {
        return {
            lights: line.match(/\[([^\]]+)\]/)[1],
            buttons: [...line.matchAll(/\(([^)]+)\)/g)].map(m =>
                m[1].split(',').map(Number)
            ),
            targets: line
                .match(/\{([^}]+)\}/)[1]
                .split(',')
                .map(Number)
        };
    }

    function subsets(buttons, length) {
        const groups = new Map();

        function visit(index, counts, presses) {
            if (index === buttons.length) {
                const parity = counts.map(n => n % 2).join('');
                if (!groups.has(parity)) groups.set(parity, []);
                groups.get(parity).push({ counts: [...counts], presses });
                return;
            }
            visit(index + 1, counts, presses);
            for (const i of buttons[index]) counts[i]++;
            visit(index + 1, counts, presses + 1);
            for (const i of buttons[index]) counts[i]--;
        }

        visit(0, Array(length).fill(0), 0);
        return groups;
    }

    registerSolver(2025, 10, 1, function(input) {
        let total = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            const { lights, buttons } = parse(line);
            const parity = [...lights].map(c => (c === '#' ? 1 : 0)).join('');
            const options = subsets(buttons, lights.length).get(parity) ?? [];
            if (!options.length)
                throw new Error('No light configuration found.');
            total += Math.min(...options.map(option => option.presses));
        }
        return total;
    });

    registerSolver(2025, 10, 2, function(input) {
        let total = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            const { buttons, targets } = parse(line);
            const groups = subsets(buttons, targets.length);
            const memo = new Map();

            function minimum(remaining) {
                if (remaining.every(n => n === 0)) return 0;
                const key = remaining.join(',');
                if (memo.has(key)) return memo.get(key);
                const parity = remaining.map(n => n % 2).join('');
                let best = Infinity;
                for (const { counts, presses } of groups.get(parity) ?? []) {
                    if (counts.some((n, i) => n > remaining[i])) continue;
                    const next = remaining.map((n, i) => (n - counts[i]) / 2);
                    best = Math.min(best, presses + 2 * minimum(next));
                }
                memo.set(key, best);
                return best;
            }

            const result = minimum(targets);
            if (!Number.isFinite(result))
                throw new Error('No joltage configuration found.');
            total += result;
        }
        return total;
    });
})();

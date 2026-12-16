(() => {
    function simulate(input) {
        const bots = new Map(),
            rules = new Map(),
            outputs = new Map();

        function give(bot, value) {
            if (!bots.has(bot)) bots.set(bot, []);
            bots.get(bot).push(value);
        }

        for (const line of input.trim().split(/\r?\n/)) {
            let match = line.match(/^value (\d+) goes to bot (\d+)$/);
            if (match) {
                give(+match[2], +match[1]);
                continue;
            }
            match = line.match(
                new RegExp(
                    '^bot (\\d+) gives low to (bot|output) (\\d+)' +
                    ' and high to (bot|output) (\\d+)$'
                )
            );
            if (match)
                rules.set(+match[1], [
                    [match[2], +match[3]],
                    [match[4], +match[5]]
                ]);
        }
        let comparer = null;
        while (true) {
            const ready = [...bots].find(
                ([id, chips]) => chips.length === 2 && rules.has(id)
            );
            if (!ready) break;
            const [id, chips] = ready;
            chips.sort((a, b) => a - b);
            if (chips[0] === 17 && chips[1] === 61) comparer = id;
            const values = chips.splice(0, 2);
            rules.get(id).forEach(([type, target], i) => {
                if (type === 'bot') give(target, values[i]);
                else outputs.set(target, values[i]);
            });
        }
        return { comparer, outputs };
    }

    registerSolver(2016, 10, 1, function(input) {
        const answer = simulate(input).comparer;
        if (answer === null) throw new Error('Comparison not found.');
        return answer;
    });

    registerSolver(2016, 10, 2, function(input) {
        const { outputs } = simulate(input);
        return outputs.get(0) * outputs.get(1) * outputs.get(2);
    });
})();

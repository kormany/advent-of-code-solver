(() => {
    function countMatches(input, recursive) {
        const [ruleText, messageText] = input.trim().split(/\r?\n\s*\r?\n/);
        const rules = new Map();
        for (const line of ruleText.split(/\r?\n/)) {
            const [id, body] = line.split(': ');
            rules.set(
                Number(id),
                body.startsWith('"')
                    ? body[1]
                    : body.split(' | ').map(seq => seq.split(' ').map(Number))
            );
        }
        if (recursive) {
            rules.set(8, [[42], [42, 8]]);
            rules.set(11, [
                [42, 31],
                [42, 11, 31]
            ]);
        }

        function matches(message) {
            const memo = new Map();

            function ends(id, start) {
                if (start >= message.length) return [];
                const key = id + ',' + start;
                if (memo.has(key)) return memo.get(key);
                const rule = rules.get(id);
                let result = [];
                if (typeof rule === 'string') {
                    if (message[start] === rule) result = [start + 1];
                } else {
                    for (const sequence of rule) {
                        let positions = [start];
                        for (const next of sequence)
                            positions = [
                                ...new Set(
                                    positions.flatMap(pos => ends(next, pos))
                                )
                            ];
                        result.push(...positions);
                    }
                }
                result = [...new Set(result)];
                memo.set(key, result);
                return result;
            }

            return ends(0, 0).includes(message.length);
        }

        return messageText.split(/\r?\n/).filter(matches).length;
    }

    registerSolver(2020, 19, 1, function(input) {
        return countMatches(input, false);
    });

    registerSolver(2020, 19, 2, function(input) {
        return countMatches(input, true);
    });
})();

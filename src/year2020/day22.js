(() => {
    function parse(input) {
        return input
            .trim()
            .split(/\r?\n\s*\r?\n/)
            .map(block => block.split(/\r?\n/).slice(1).map(Number));
    }

    function score(deck) {
        return deck.reduce(
            (total, card, index) => total + card * (deck.length - index),
            0
        );
    }

    function combat(first, second, recursive) {
        const seen = new Set();
        while (first.length && second.length) {
            if (recursive) {
                const key = first.join(',') + '|' + second.join(',');
                if (seen.has(key)) return { winner: 1, deck: first };
                seen.add(key);
            }
            const a = first.shift(),
                b = second.shift();
            let winner = a > b ? 1 : 2;
            if (recursive && first.length >= a && second.length >= b)
                winner = combat(
                    first.slice(0, a),
                    second.slice(0, b),
                    true
                ).winner;
            if (winner === 1) first.push(a, b);
            else second.push(b, a);
        }
        return first.length
            ? { winner: 1, deck: first }
            : { winner: 2, deck: second };
    }

    registerSolver(2020, 22, 1, function(input) {
        return score(combat(...parse(input), false).deck);
    });

    registerSolver(2020, 22, 2, function(input) {
        return score(combat(...parse(input), true).deck);
    });
})();

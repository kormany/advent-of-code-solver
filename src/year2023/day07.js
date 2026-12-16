(() => {
    function winnings(input, jokers) {
        const order = jokers ? 'J23456789TQKA' : '23456789TJQKA';

        function rank(hand) {
            const counts = new Map();
            let wild = 0;
            for (const card of hand) {
                if (jokers && card === 'J') wild++;
                else counts.set(card, (counts.get(card) || 0) + 1);
            }
            const groups = [...counts.values()].sort((a, b) => b - a);
            groups[0] = (groups[0] || 0) + wild;
            return groups[0] * 10 + (groups[1] || 0);
        }

        const hands = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.trim().split(/\s+/));
        hands.sort((a, b) => {
            const difference = rank(a[0]) - rank(b[0]);
            if (difference) return difference;
            for (let i = 0; i < 5; i++) {
                const d = order.indexOf(a[0][i]) - order.indexOf(b[0][i]);
                if (d) return d;
            }
            return 0;
        });
        return hands.reduce(
            (sum, [, bid], i) => sum + Number(bid) * (i + 1),
            0
        );
    }

    registerSolver(2023, 7, 1, function(input) {
        return winnings(input, false);
    });

    registerSolver(2023, 7, 2, function(input) {
        return winnings(input, true);
    });
})();

(() => {
    function play(input, total, moves) {
        const labels = [...input.trim()].map(Number);
        const next = new Int32Array(total + 1);
        for (let i = 0; i < labels.length - 1; i++)
            next[labels[i]] = labels[i + 1];
        let last = labels.at(-1);
        for (let label = Math.max(...labels) + 1; label <= total; label++) {
            next[last] = label;
            last = label;
        }
        next[last] = labels[0];
        let current = labels[0];
        for (let move = 0; move < moves; move++) {
            const a = next[current],
                b = next[a],
                c = next[b];
            next[current] = next[c];
            let destination = current === 1 ? total : current - 1;
            while (destination === a || destination === b || destination === c)
                destination = destination === 1 ? total : destination - 1;
            next[c] = next[destination];
            next[destination] = a;
            current = next[current];
        }
        return next;
    }

    function order(input) {
        const next = play(input, input.trim().length, 100);
        let result = '';
        for (let label = next[1]; label !== 1; label = next[label])
            result += label;
        return result;
    }

    function product(input) {
        const next = play(input, 1000000, 10000000);
        return next[1] * next[next[1]];
    }

    registerSolver(2020, 23, 1, function(input) {
        return order(input);
    });

    registerSolver(2020, 23, 2, function(input) {
        return product(input);
    });
})();

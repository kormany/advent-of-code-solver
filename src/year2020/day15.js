(() => {
    function play(input, turns) {
        const numbers = input.trim().split(',').map(Number);
        if (turns <= numbers.length) return numbers[turns - 1];
        const lastSeen = new Int32Array(turns);
        const large = new Map();
        const get = n => (n < turns ? lastSeen[n] : large.get(n) || 0);
        const set = (n, t) => {
            if (n < turns) lastSeen[n] = t;
            else large.set(n, t);
        };
        for (let i = 0; i < numbers.length - 1; i++) set(numbers[i], i + 1);
        let last = numbers.at(-1);
        for (let turn = numbers.length; turn < turns; turn++) {
            const previous = get(last);
            set(last, turn);
            last = previous === 0 ? 0 : turn - previous;
        }
        return last;
    }

    registerSolver(2020, 15, 1, function(input) {
        return play(input, 2020);
    });

    registerSolver(2020, 15, 2, function(input) {
        return play(input, 30000000);
    });
})();

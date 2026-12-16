(() => {
    function play(input, multiplier) {
        const [players, last] = input.match(/\d+/g).map(Number);
        const count = last * multiplier;
        const next = new Int32Array(count + 1),
            previous = new Int32Array(count + 1);
        const scores = new Float64Array(players);
        let current = 0;
        for (let marble = 1; marble <= count; marble++) {
            if (marble % 23 === 0) {
                for (let i = 0; i < 7; i++) current = previous[current];
                scores[(marble - 1) % players] += marble + current;
                next[previous[current]] = next[current];
                previous[next[current]] = previous[current];
                current = next[current];
            } else {
                const left = next[current],
                    right = next[left];
                next[left] = marble;
                previous[marble] = left;
                next[marble] = right;
                previous[right] = marble;
                current = marble;
            }
        }
        return Math.max(...scores);
    }

    registerSolver(2018, 9, 1, function(input) {
        return play(input, 1);
    });

    registerSolver(2018, 9, 2, function(input) {
        return play(input, 100);
    });
})();

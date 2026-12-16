(() => {
    function judge(input, pairs, multipleA, multipleB) {
        let [a, b] = input.trim().match(/\d+/g).map(Number);
        let matches = 0;
        for (let i = 0; i < pairs; i++) {
            do {
                a = (a * 16807) % 2147483647;
            } while (a % multipleA !== 0);
            do {
                b = (b * 48271) % 2147483647;
            } while (b % multipleB !== 0);
            if ((a & 65535) === (b & 65535)) matches++;
        }
        return matches;
    }

    registerSolver(2017, 15, 1, function(input) {
        return judge(input, 40000000, 1, 1);
    });

    registerSolver(2017, 15, 2, function(input) {
        return judge(input, 5000000, 4, 8);
    });
})();

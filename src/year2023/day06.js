(() => {
    function wins(time, distance) {
        if ((time / 2n) * (time - time / 2n) <= distance) return 0n;
        let low = 0n,
            high = time / 2n;
        while (low < high) {
            const middle = (low + high) / 2n;
            if (middle * (time - middle) > distance) high = middle;
            else low = middle + 1n;
        }
        return time - 2n * low + 1n;
    }

    registerSolver(2023, 6, 1, function(input) {
        const [times, distances] = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.match(/\d+/g).map(BigInt));
        return String(
            times.reduce(
                (product, time, i) => product * wins(time, distances[i]),
                1n
            )
        );
    });

    registerSolver(2023, 6, 2, function(input) {
        const [time, distance] = input
            .trim()
            .split(/\r?\n/)
            .map(line => BigInt(line.match(/\d+/g).join('')));
        return String(wins(time, distance));
    });
})();

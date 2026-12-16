(() => {
    function layers(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => line.split(': ').map(Number));
    }

    function caught(depth, range, delay) {
        return range === 1 || (depth + delay) % (2 * (range - 1)) === 0;
    }

    registerSolver(2017, 13, 1, function(input) {
        return layers(input).reduce(
            (sum, [depth, range]) =>
                sum + (caught(depth, range, 0) ? depth * range : 0),
            0
        );
    });

    registerSolver(2017, 13, 2, function(input) {
        const firewall = layers(input).sort((a, b) => a[1] - b[1]);
        if (firewall.some(([, range]) => range === 1))
            throw new Error('No safe delay.');
        for (let delay = 0; ; delay++) {
            if (
                firewall.every(([depth, range]) => !caught(depth, range, delay))
            )
                return delay;
        }
    });
})();

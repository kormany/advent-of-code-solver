(() => {
    function mix(input, key, rounds) {
        const original = input
            .trim()
            .split(/\r?\n/)
            .map(line => ({ value: Number(line) * key }));
        const mixed = original.slice(),
            mod = mixed.length - 1;
        for (let round = 0; round < rounds; round++)
            for (const item of original) {
                const index = mixed.indexOf(item);
                mixed.splice(index, 1);
                const next = (((index + item.value) % mod) + mod) % mod;
                mixed.splice(next, 0, item);
            }
        const zero = mixed.findIndex(item => item.value === 0);
        return [1000, 2000, 3000].reduce(
            (sum, n) => sum + mixed[(zero + n) % mixed.length].value,
            0
        );
    }

    registerSolver(2022, 20, 1, function(input) {
        return mix(input, 1, 1);
    });

    registerSolver(2022, 20, 2, function(input) {
        return mix(input, 811589153, 10);
    });
})();

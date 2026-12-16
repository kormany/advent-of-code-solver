(() => {
    function solve(input, part) {
        const secrets = input.trim().split(/\s+/).map(Number),
            totals = new Int32Array(19 ** 4);
        let sum = 0;

        function next(n) {
            n = ((n << 6) ^ n) & 0xffffff;
            n = ((n >>> 5) ^ n) & 0xffffff;
            return ((n << 11) ^ n) & 0xffffff;
        }

        for (let secret of secrets) {
            let price = secret % 10,
                key = 0;
            const seen = new Set();
            for (let i = 0; i < 2000; i++) {
                secret = next(secret);
                const newPrice = secret % 10;
                key = (key * 19 + newPrice - price + 9) % 19 ** 4;
                price = newPrice;
                if (i >= 3 && !seen.has(key)) {
                    seen.add(key);
                    totals[key] += price;
                }
            }
            sum += secret;
        }
        return part === 1 ? sum : totals.reduce((a, b) => Math.max(a, b), 0);
    }

    registerSolver(2024, 22, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 22, 2, function(input) {
        return solve(input, 2);
    });
})();

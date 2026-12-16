(() => {
    function sparseHash(lengths, rounds) {
        const numbers = Array.from({ length: 256 }, (_, i) => i);
        let position = 0,
            skip = 0;
        for (let round = 0; round < rounds; round++) {
            for (const length of lengths) {
                for (let i = 0; i < Math.floor(length / 2); i++) {
                    const a = (position + i) % 256;
                    const b = (position + length - 1 - i) % 256;
                    [numbers[a], numbers[b]] = [numbers[b], numbers[a]];
                }
                position = (position + length + skip++) % 256;
            }
        }
        return numbers;
    }

    registerSolver(2017, 10, 1, function(input) {
        const numbers = sparseHash(input.trim().split(',').map(Number), 1);
        return numbers[0] * numbers[1];
    });

    registerSolver(2017, 10, 2, function(input) {
        const lengths = [...input.trim()]
            .map(c => c.charCodeAt(0))
            .concat(17, 31, 73, 47, 23);
        const numbers = sparseHash(lengths, 64);
        let hash = '';
        for (let i = 0; i < 256; i += 16) {
            hash += numbers
                .slice(i, i + 16)
                .reduce((a, b) => a ^ b, 0)
                .toString(16)
                .padStart(2, '0');
        }
        return hash;
    });
})();

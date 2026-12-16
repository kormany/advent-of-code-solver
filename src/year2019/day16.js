(() => {
    function part1(input) {
        let digits = [...input.trim()].map(Number);
        for (let phase = 0; phase < 100; phase++) {
            const prefix = [0];
            for (const digit of digits) prefix.push(prefix.at(-1) + digit);
            digits = digits.map((_, i) => {
                const width = i + 1;
                let sum = 0;
                for (let start = i; start < digits.length; start += 4 * width) {
                    sum +=
                        prefix[Math.min(start + width, digits.length)] -
                        prefix[start];
                    const negative = start + 2 * width;
                    if (negative < digits.length)
                        sum -=
                            prefix[Math.min(negative + width, digits.length)] -
                            prefix[negative];
                }
                return Math.abs(sum) % 10;
            });
        }
        return digits.slice(0, 8).join('');
    }

    function part2(input) {
        const original = [...input.trim()].map(Number),
            length = original.length * 10000;
        const offset = Number(input.trim().slice(0, 7));
        if (offset < length / 2 || offset >= length)
            throw new Error('Unsupported FFT message offset.');
        const digits = Uint8Array.from(
            { length: length - offset },
            (_, i) => original[(offset + i) % original.length]
        );
        for (let phase = 0; phase < 100; phase++)
            for (let i = digits.length - 2; i >= 0; i--)
                digits[i] = (digits[i] + digits[i + 1]) % 10;
        return Array.from(digits.slice(0, 8)).join('');
    }

    registerSolver(2019, 16, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 16, 2, function(input) {
        return part2(input);
    });
})();

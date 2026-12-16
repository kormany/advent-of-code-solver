(() => {
    function mod(value, size) {
        return ((value % size) + size) % size;
    }

    function power(base, exponent, size) {
        let result = 1n;
        while (exponent > 0n) {
            if (exponent % 2n === 1n) result = mod(result * base, size);
            base = mod(base * base, size);
            exponent /= 2n;
        }
        return result;
    }

    function transform(input, size) {
        let a = 1n,
            b = 0n;
        for (const line of input.trim().split(/\r?\n/)) {
            if (line === 'deal into new stack') {
                a = -a;
                b = -b - 1n;
            } else if (line.startsWith('cut ')) b -= BigInt(line.slice(4));
            else if (line.startsWith('deal with increment ')) {
                const n = BigInt(line.slice(20));
                a *= n;
                b *= n;
            } else throw new Error('Unknown shuffle instruction.');
            a = mod(a, size);
            b = mod(b, size);
        }
        return [a, b];
    }

    function part1(input) {
        const size = 10007n,
            [a, b] = transform(input, size);
        return mod(a * 2019n + b, size).toString();
    }

    function part2(input) {
        const size = 119315717514047n,
            count = 101741582076661n;
        const [a, b] = transform(input, size),
            repeatedA = power(a, count, size);
        const repeatedB =
            a === 1n
                ? mod(b * count, size)
                : mod(
                      b *
                          (repeatedA - 1n) *
                          power(mod(a - 1n, size), size - 2n, size),
                      size
                  );
        return mod(
            (2020n - repeatedB) * power(repeatedA, size - 2n, size),
            size
        ).toString();
    }

    registerSolver(2019, 22, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 22, 2, function(input) {
        return part2(input);
    });
})();

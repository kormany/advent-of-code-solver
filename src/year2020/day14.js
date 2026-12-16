(() => {
    function execute(input, floating) {
        let mask = '';
        const memory = new Map();
        for (const line of input.trim().split(/\r?\n/)) {
            if (line.startsWith('mask')) {
                mask = line.split(' = ')[1];
                continue;
            }
            const [, addressText, valueText] = line.match(
                /^mem\[(\d+)\] = (\d+)$/
            );
            const address = BigInt(addressText),
                value = BigInt(valueText);
            if (!floating) {
                const bits = value.toString(2).padStart(36, '0');
                memory.set(
                    address,
                    BigInt(
                        '0b' +
                            [...mask]
                                .map((bit, i) => (bit === 'X' ? bits[i] : bit))
                                .join('')
                    )
                );
            } else {
                const bits = address.toString(2).padStart(36, '0');

                function store(i, result) {
                    if (i === 36) {
                        memory.set(result, value);
                        return;
                    }
                    const bit = mask[i];
                    if (bit === 'X') {
                        store(i + 1, result * 2n);
                        store(i + 1, result * 2n + 1n);
                    } else
                        store(
                            i + 1,
                            result * 2n + BigInt(bit === '1' ? '1' : bits[i])
                        );
                }

                store(0, 0n);
            }
        }
        return [...memory.values()]
            .reduce((sum, value) => sum + value, 0n)
            .toString();
    }

    registerSolver(2020, 14, 1, function(input) {
        return execute(input, false);
    });

    registerSolver(2020, 14, 2, function(input) {
        return execute(input, true);
    });
})();

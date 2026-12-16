(() => {
    function solve(input, multipleRepeats) {
        const ranges = input
            .trim()
            .split(',')
            .map(range => range.split('-').map(BigInt));
        const invalid = new Set();
        for (const [start, end] of ranges) {
            for (let length = 2; length <= String(end).length; length++) {
                for (let repeats = 2; repeats <= length; repeats++) {
                    if (
                        length % repeats !== 0 ||
                        (!multipleRepeats && repeats !== 2)
                    )
                        continue;
                    const blockLength = length / repeats;
                    const base = 10n ** BigInt(blockLength);
                    let multiplier = 0n;
                    for (let i = 0; i < repeats; i++)
                        multiplier = multiplier * base + 1n;

                    const lower = (start + multiplier - 1n) / multiplier;
                    const upper = end / multiplier;
                    const firstBlock = lower > base / 10n ? lower : base / 10n;
                    const lastBlock = upper < base - 1n ? upper : base - 1n;
                    for (let block = firstBlock; block <= lastBlock; block++) {
                        invalid.add(block * multiplier);
                    }
                }
            }
        }
        return [...invalid].reduce((sum, id) => sum + id, 0n);
    }

    registerSolver(2025, 2, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2025, 2, 2, function(input) {
        return solve(input, true);
    });
})();

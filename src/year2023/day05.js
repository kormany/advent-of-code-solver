(() => {
    function parse(input) {
        const [seedLine, ...blocks] = input.trim().split(/\r?\n\s*\r?\n/);
        return {
            seeds: seedLine.match(/\d+/g).map(Number),
            maps: blocks.map(block =>
                block
                    .split(/\r?\n/)
                    .slice(1)
                    .map(line => line.match(/\d+/g).map(Number))
            )
        };
    }

    function minimum(input, pairs) {
        const { seeds, maps } = parse(input);
        let ranges = [];
        for (let i = 0; i < seeds.length; i += pairs ? 2 : 1)
            ranges.push([seeds[i], seeds[i] + (pairs ? seeds[i + 1] : 1)]);
        for (const map of maps) {
            const output = [];
            for (const range of ranges) {
                let pending = [range];
                for (const [destination, source, length] of map) {
                    const remaining = [];
                    for (const [start, end] of pending) {
                        const left = Math.max(start, source);
                        const right = Math.min(end, source + length);
                        if (left >= right) remaining.push([start, end]);
                        else {
                            output.push([
                                left + destination - source,
                                right + destination - source
                            ]);
                            if (start < left) remaining.push([start, left]);
                            if (right < end) remaining.push([right, end]);
                        }
                    }
                    pending = remaining;
                }
                output.push(...pending);
            }
            ranges = output;
        }
        return Math.min(...ranges.map(r => r[0]));
    }

    registerSolver(2023, 5, 1, function(input) {
        return minimum(input, false);
    });

    registerSolver(2023, 5, 2, function(input) {
        return minimum(input, true);
    });
})();

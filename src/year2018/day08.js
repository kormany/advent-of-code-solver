(() => {
    function parse(input) {
        const numbers = input.trim().split(/\s+/).map(Number);
        let index = 0,
            sum = 0;

        function readNode() {
            const childCount = numbers[index++],
                metadataCount = numbers[index++];
            const children = Array.from({ length: childCount }, readNode);
            let value = 0;
            for (let i = 0; i < metadataCount; i++) {
                const entry = numbers[index++];
                sum += entry;
                value += childCount ? children[entry - 1] || 0 : entry;
            }
            return value;
        }

        const value = readNode();
        return { sum, value };
    }

    registerSolver(2018, 8, 1, function(input) {
        return parse(input).sum;
    });

    registerSolver(2018, 8, 2, function(input) {
        return parse(input).value;
    });
})();
